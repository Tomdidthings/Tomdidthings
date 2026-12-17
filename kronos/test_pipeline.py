"""Exercise the REST client offline with synthetic market data."""
import unittest
from unittest.mock import patch

import requests

from data_pipeline import get_candles


class PipelineTests(unittest.TestCase):
    @patch("data_pipeline.requests.get")
    def test_closed_rows(self, get):
        row = [0, "1", "3", "1", "2", "10"] + [0] * 6
        get.return_value.json.return_value = [row, [300000] + row[1:]]
        frame = get_candles(2)
        self.assertEqual(len(frame), 1)
        self.assertEqual(frame.iloc[0].timestamp.value, 0)
        self.assertEqual(frame.iloc[0].close, 2.0)
        self.assertEqual(get.call_args.kwargs["timeout"], 10)

    @patch("data_pipeline.time.sleep")
    @patch("data_pipeline.requests.get", side_effect=requests.Timeout)
    def test_bounded_retry(self, get, sleep):
        self.assertTrue(get_candles().empty)
        self.assertEqual(get.call_count, 5)
        self.assertEqual([call.args[0] for call in sleep.call_args_list], [1, 2, 4, 8])


if __name__ == "__main__":
    unittest.main()
