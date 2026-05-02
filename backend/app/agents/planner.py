import logging

logger = logging.getLogger(__name__)

class PlannerAgent:
    def generate_plan(self, analysis_summary: dict):
        # Basic logic to suggest study hours
        avg_hours = analysis_summary.get("avg_hours", 0)
        target = 4.0
        
        suggestion = "Keep it up!"
        if avg_hours < target:
            suggestion = f"Try to increase daily study by {target - avg_hours:.1f} hours."
            
        plan = [
            {"day": "Monday", "focus": "Core subjects", "goal": f"{target} hours"},
            {"day": "Tuesday", "focus": "Review", "goal": f"{target} hours"},
        ]
        
        return {"plan": plan, "recommendation": suggestion}
