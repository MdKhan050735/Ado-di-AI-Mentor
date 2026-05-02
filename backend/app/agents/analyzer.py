import pandas as pd
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class AnalyzerAgent:
    def analyze_data(self, study_data: list):
        try:
            df = pd.DataFrame(study_data)
            summary = {
                "avg_hours": float(df["hours"].mean()),
                "total_tasks": int(df["tasks"].sum()),
                "efficiency": float(df["tasks"].sum() / df["hours"].sum()) if df["hours"].sum() > 0 else 0
            }
            logger.info("Analysis completed successfully")
            return summary
        except Exception as e:
            logger.error(f"Analysis failed: {e}")
            return {"error": str(e)}
