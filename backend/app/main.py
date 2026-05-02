from fastapi import FastAPI
from app.agents.analyzer import AnalyzerAgent
from app.agents.planner import PlannerAgent
from app.agents.motivation import MotivationAgent
from app.agents.dashboard import DashboardAgent
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Ado-Di AI Study Mentor")

class StudySession(BaseModel):
    date: str
    hours: float
    tasks: int

analyzer = AnalyzerAgent()
planner = PlannerAgent()
motivator = MotivationAgent()
dashboard = DashboardAgent()

@app.get("/")
def read_root():
    return {"message": "Welcome to Ado-Di AI Study Mentor API"}

@app.post("/analyze")
def analyze(data: List[StudySession]):
    raw_data = [item.dict() for item in data]
    return analyzer.analyze_data(raw_data)

@app.post("/plan")
def plan(data: List[StudySession]):
    summary = analyzer.analyze_data([item.dict() for item in data])
    return planner.generate_plan(summary)

@app.get("/motivate")
def motivate():
    return motivator.get_motivation("active")

@app.post("/dashboard")
def get_dashboard(data: List[StudySession]):
    return dashboard.get_stats([item.dict() for item in data])
