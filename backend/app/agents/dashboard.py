class DashboardAgent:
    def get_stats(self, study_data: list):
        # Convert raw history to chart-ready format
        return {
            "chartData": study_data,
            "widgets": [
                {"title": "Total Progress", "value": "75%"},
                {"title": "Current Streak", "value": "5 Days"}
            ]
        }
