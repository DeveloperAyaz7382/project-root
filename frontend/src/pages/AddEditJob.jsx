import { useEffect } from "react";
import { Form, Input, Button, message, Select, DatePicker } from "antd";
import dayjs from "dayjs";
import { createJob, updateJob } from "../services/jobService";

const { Option } = Select;

export default function AddEditJob({ job, onSave }) {
  const [form] = Form.useForm();

  // Set initial values if editing
  useEffect(() => {
    if (job) {
      form.setFieldsValue({
        title: job.title || "",
        company: job.company || "",
        location: job.location || "",
        job_type: job.job_type || "",
        posting_date: job.posting_date ? dayjs(job.posting_date) : null,
        tags: Array.isArray(job.tags) ? job.tags.join(",") : job.tags || "",
      });
    } else {
      form.resetFields();
    }
  }, [job, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        ...values,
        posting_date: values.posting_date
          ? values.posting_date.format("YYYY-MM-DD")
          : null,
        tags: values.tags ? values.tags.split(",").map((t) => t.trim()) : [],
      };

      if (job) {
        await updateJob(job.id, payload); // PUT /jobs/:id
        message.success("Job updated successfully!");
      } else {
        await createJob(payload); // POST /jobs
        message.success("Job created successfully!");
      }

      onSave?.();
      form.resetFields();
    } catch (err) {
      console.error("Error saving job:", err);
      message.error("Failed to save job.");
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      style={{
        maxWidth: 600,
        margin: "0 auto",
        padding: 24,
        border: "1px solid #f0f0f0",
        borderRadius: 8,
      }}
    >
      <Form.Item
        name="title"
        label="Job Title"
        rules={[{ required: true, message: "Please enter job title" }]}
      >
        <Input placeholder="Enter job title" />
      </Form.Item>

      <Form.Item
        name="company"
        label="Company"
        rules={[{ required: true, message: "Please enter company name" }]}
      >
        <Input placeholder="Enter company name" />
      </Form.Item>

      <Form.Item
        name="location"
        label="Location"
        rules={[{ required: true, message: "Please enter location" }]}
      >
        <Input placeholder="Enter location" />
      </Form.Item>

      <Form.Item
        name="job_type"
        label="Job Type"
        rules={[{ required: true, message: "Please select job type" }]}
      >
        <Select placeholder="Select job type" allowClear>
          <Option value="Full-time">Full-time</Option>
          <Option value="Part-time">Part-time</Option>
          <Option value="Internship">Internship</Option>
          <Option value="Contract">Contract</Option>
        </Select>
      </Form.Item>

      <Form.Item name="posting_date" label="Posting Date">
        <DatePicker style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item name="tags" label="Tags (comma separated)">
        <Input placeholder="e.g. JavaScript, React, Node.js" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          {job ? "Update Job" : "Add Job"}
        </Button>
      </Form.Item>
    </Form>
  );
}
