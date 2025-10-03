from flask import Blueprint, request, jsonify
from db import db
from models.job import Job
from flask_cors import cross_origin
from datetime import datetime

job_bp = Blueprint("job", __name__)


# Health route
@job_bp.route("/status")
def status():
    return {"message": "Job API is running"}


# ---------------------------
# GET Jobs (filter + sort)
# ---------------------------
@job_bp.route("/", methods=["GET"])
def get_jobs():
    query = Job.query

    job_type = request.args.get("job_type")
    location = request.args.get("location")
    tag = request.args.get("tag")
    sort = request.args.get("sort")

    if job_type:
        query = query.filter(Job.job_type == job_type)
    if location:
        query = query.filter(Job.location.ilike(f"%{location}%"))
    if tag:
        query = query.filter(Job.tags.ilike(f"%{tag}%"))

    if sort == "posting_date_desc":
        query = query.order_by(Job.posting_date.desc())
    elif sort == "posting_date_asc":
        query = query.order_by(Job.posting_date.asc())

    jobs = query.all()
    return jsonify([job.to_dict() for job in jobs])


# ---------------------------
# CREATE Job
# ---------------------------
@job_bp.route("/", methods=["POST"])
def create_job():
    data = request.json
    tags = data.get("tags", "")

    # ✅ Handle tags
    if isinstance(tags, list):
        tags_str = ",".join(tags)
    else:
        tags_str = tags.strip()

    # ✅ Handle posting_date (frontend sends "YYYY-MM-DD")
    posting_date_str = data.get("posting_date")
    posting_date = (
        datetime.strptime(posting_date_str, "%Y-%m-%d") if posting_date_str else datetime.utcnow()
    )

    job = Job(
        title=data["title"],
        company=data["company"],
        location=data["location"],
        job_type=data.get("job_type"),
        tags=tags_str,
        posting_date=posting_date,
    )
    db.session.add(job)
    db.session.commit()
    return jsonify({"message": "Job created", "id": job.id}), 201


# ---------------------------
# UPDATE Job
# ---------------------------
@job_bp.route("/<int:job_id>", methods=["PUT"])
def update_job(job_id):
    job = Job.query.get_or_404(job_id)
    data = request.json

    job.title = data.get("title", job.title)
    job.company = data.get("company", job.company)
    job.location = data.get("location", job.location)
    job.job_type = data.get("job_type", job.job_type)

    # ✅ Update posting_date
    posting_date_str = data.get("posting_date")
    if posting_date_str:
        job.posting_date = datetime.strptime(posting_date_str, "%Y-%m-%d")

    # ✅ Update tags
    tags = data.get("tags")
    if tags:
        job.tags = ",".join(tags) if isinstance(tags, list) else tags

    db.session.commit()
    return jsonify(job.to_dict())


# ---------------------------
# DELETE Job
# ---------------------------
@job_bp.route("/<int:job_id>", methods=["DELETE"])
def delete_job(job_id):
    job = Job.query.get_or_404(job_id)
    db.session.delete(job)
    db.session.commit()
    return jsonify({"message": f"Job {job_id} deleted successfully"})
