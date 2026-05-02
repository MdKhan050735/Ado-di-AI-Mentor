import random

class MotivationAgent:
    quotes = [
        "The secret of getting ahead is getting started.",
        "It always seems impossible until it's done.",
        "Success is the sum of small efforts, repeated day in and day out.",
        "Don't watch the clock; do what it does. Keep going."
    ]

    def get_motivation(self, status: str):
        quote = random.choice(self.quotes)
        return {
            "message": f"Stay focused! {quote}",
            "mood_booster": "Take a 5-minute break and breathe."
        }
