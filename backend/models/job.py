from datetime import datetime
from db import db

class Job(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(120), nullable=False)
    company = db.Column(db.String(120), nullable=False)
    location = db.Column(db.String(120), nullable=False)
    job_type = db.Column(db.String(50))
    tags = db.Column(db.String(255))
    posting_date = db.Column(db.DateTime, default=datetime.utcnow)  # ✅

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "company": self.company,
            "location": self.location,
            "job_type": self.job_type,
            "tags": self.tags.split(",") if self.tags else [],
            "posting_date": self.posting_date.strftime("%Y-%m-%d"),
        }
