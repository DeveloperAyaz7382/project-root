from selenium import webdriver
from selenium.webdriver.common.by import By
from backend.models.job import Job
from backend.db import db
from backend.app import create_app

app = create_app()

def scrape_jobs():
    driver = webdriver.Chrome()
    driver.get("https://www.actuarylist.com")

    jobs = driver.find_elements(By.CSS_SELECTOR, ".job-card")[:50]  # first 50 jobs
    with app.app_context():
        for job in jobs:
            title = job.find_element(By.CSS_SELECTOR, ".job-title").text
            company = job.find_element(By.CSS_SELECTOR, ".job-company").text
            location = job.find_element(By.CSS_SELECTOR, ".job-location").text
            job_type = "Full-time"  # fallback
            tags = "General"

            if not Job.query.filter_by(title=title, company=company, location=location).first():
                new_job = Job(title=title, company=company, location=location, job_type=job_type, tags=tags)
                db.session.add(new_job)

        db.session.commit()

    driver.quit()

if __name__ == "__main__":
    scrape_jobs()
