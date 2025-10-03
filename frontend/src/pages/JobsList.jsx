import { useEffect, useState } from "react";
import { getJobs, updateJob, deleteJob } from "../services/jobService";
import {
  Card,
  Tag,
  Button,
  Modal,
  Form,
  Input,
  Space,
  Typography,
  Spin,
  message,
  DatePicker,
} from "antd";
import FilterSortJob from "../components/FilterSortJob";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { confirm } = Modal;

export default function JobsList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState(null);
  const [filters, setFilters] = useState({ q: "", type: "all", location: "" });
  const [deletingId, setDeletingId] = useState(null);
  const [form] = Form.useForm();

  // Fetch jobs with filters
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await getJobs(filters);
      setJobs(res.data || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
      message.error("Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  // Handle edit
  const handleEdit = (job) => {
    setEditingJob(job);
    form.setFieldsValue({
      title: job.title,
      company: job.company,
      location: job.location,
      job_type: job.job_type,
      posting_date: job.posting_date ? dayjs(job.posting_date) : null,
      tags: Array.isArray(job.tags) ? job.tags.join(",") : job.tags,
    });
  };

  // Handle save
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const updated = {
        ...values,
        posting_date: values.posting_date
          ? values.posting_date.format("YYYY-MM-DD")
          : null,
        tags: values.tags ? values.tags.split(",").map((t) => t.trim()) : [],
      };

      await updateJob(editingJob.id, updated);

      setJobs((prev) =>
        prev.map((j) => (j.id === editingJob.id ? { ...j, ...updated } : j))
      );

      setEditingJob(null);
      message.success("Job updated successfully!");
    } catch (err) {
      console.error("Error updating job:", err);
      message.error("Failed to update job.");
    }
  };

   // Handle delete
 const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this job?")) return;

  setDeletingId(id);
  try {
    await deleteJob(id);
    setJobs((prev) => prev.filter((j) => j.id !== id));
    message.success("Job deleted successfully!");
  } catch (err) {
    console.error("Error deleting job:", err);
    message.error("Failed to delete job.");
  } finally {
    setDeletingId(null);
  }
};


  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <Title level={2}>Available Jobs</Title>

      {/* Filter Component */}
      <FilterSortJob filters={filters} onChange={setFilters} />

      <div style={{ marginTop: 16 }}>
        {loading ? (
          <Spin fullscreen tip="Loading jobs..." />
        ) : jobs.length === 0 ? (
          <Text type="secondary">No jobs found.</Text>
        ) : (
          <Space direction="vertical" style={{ width: "100%" }}>
            {jobs.map((job) => (
              <Card
                key={job.id}
                hoverable
                style={{ width: "100%" }}
                title={
                  <Space direction="vertical">
                    <Text strong>{job.title}</Text>
                    <Text type="secondary">{job.company}</Text>
                    <Text type="secondary">{job.location}</Text>
                    <Text type="secondary">
                      Posted: {job.posting_date || "N/A"}
                    </Text>
                  </Space>
                }
                extra={
                  <Space>
                    <Button type="primary" onClick={() => handleEdit(job)}>
                      Edit
                    </Button>
                   <Button
  danger
  loading={deletingId === job.id}
  onClick={(e) => {
    e.stopPropagation();
    handleDelete(job.id);
  }}
>
  Delete
</Button>

                  </Space>
                }
              >
                {Array.isArray(job.tags) &&
                  job.tags.map((tag, i) => (
                    <Tag color="blue" key={i}>
                      {tag}
                    </Tag>
                  ))}
              </Card>
            ))}
          </Space>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        open={!!editingJob}
        title="Edit Job"
        onCancel={() => setEditingJob(null)}
        onOk={handleSave}
        okText="Save"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="company" label="Company" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="location"
            label="Location"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="job_type" label="Job Type">
            <Input placeholder="e.g. Full-time, Part-time" />
          </Form.Item>
          <Form.Item name="posting_date" label="Posting Date">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="tags" label="Tags (comma separated)">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}


