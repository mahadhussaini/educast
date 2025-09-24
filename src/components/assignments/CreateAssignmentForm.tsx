import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../layout/Layout';
import { InstructorSidebar } from '../layout/InstructorSidebar';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { validateRequired, validateMinLength, validateMaxLength } from '../../utils/validation';

interface CreateAssignmentFormData {
  title: string;
  description: string;
  classId: string;
  dueDate: string;
  maxScore: number;
  instructions: string;
  attachments: File[];
  allowLateSubmission: boolean;
  latePenalty: number;
}

export const CreateAssignmentForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreateAssignmentFormData>({
    title: '',
    description: '',
    classId: '',
    dueDate: '',
    maxScore: 100,
    instructions: '',
    attachments: [],
    allowLateSubmission: false,
    latePenalty: 0,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  // Mock class data - replace with API call
  const mockClasses = [
    { id: '1', title: 'Introduction to React' },
    { id: '2', title: 'Advanced TypeScript' },
    { id: '3', title: 'WebRTC Fundamentals' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleFileChange = (files: File[]) => {
    setFormData(prev => ({ ...prev, attachments: files }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Title validation
    const titleError = validateRequired(formData.title) ||
                      validateMinLength(formData.title, 5) ||
                      validateMaxLength(formData.title, 100);
    if (titleError) newErrors.title = titleError;

    // Description validation
    const descError = validateRequired(formData.description) ||
                     validateMinLength(formData.description, 10) ||
                     validateMaxLength(formData.description, 1000);
    if (descError) newErrors.description = descError;

    // Class selection
    if (!formData.classId) {
      newErrors.classId = 'Please select a class';
    }

    // Due date validation
    if (!formData.dueDate) {
      newErrors.dueDate = 'Please set a due date';
    } else {
      const selectedDate = new Date(formData.dueDate);
      const now = new Date();
      if (selectedDate <= now) {
        newErrors.dueDate = 'Due date must be in the future';
      }
    }

    // Max score validation
    if (formData.maxScore < 1) {
      newErrors.maxScore = 'Maximum score must be at least 1';
    } else if (formData.maxScore > 1000) {
      newErrors.maxScore = 'Maximum score cannot exceed 1000';
    }

    // Late penalty validation
    if (formData.allowLateSubmission && formData.latePenalty < 0) {
      newErrors.latePenalty = 'Late penalty cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      console.log('Creating assignment:', formData);

      // Navigate back to assignments page
      navigate('/instructor/assignments');
    } catch (error) {
      console.error('Error creating assignment:', error);
      setErrors({ general: 'Failed to create assignment. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/instructor/assignments');
  };

  return (
    <Layout sidebar={<InstructorSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Create Assignment</h1>
            <p className="mt-2 text-gray-600">Create a new assignment for your students</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Assignment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {errors.general && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                      {errors.general}
                    </div>
                  )}

                  <Input
                    label="Assignment Title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    error={errors.title}
                    placeholder="Enter assignment title"
                    required
                  />

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Description <span className="text-red-500 ml-1">*</span>
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.description ? 'border-red-300 focus:ring-red-500' : ''
                      }`}
                      placeholder="Describe the assignment requirements and objectives"
                      required
                    />
                    {errors.description && (
                      <p className="text-sm text-red-600">{errors.description}</p>
                    )}
                    <p className="text-sm text-gray-500">
                      {formData.description.length}/1000 characters
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Class <span className="text-red-500 ml-1">*</span>
                      </label>
                      <select
                        name="classId"
                        value={formData.classId}
                        onChange={handleInputChange}
                        className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                          errors.classId ? 'border-red-300 focus:ring-red-500' : ''
                        }`}
                        required
                      >
                        <option value="">Select a class</option>
                        {mockClasses.map((cls) => (
                          <option key={cls.id} value={cls.id}>{cls.title}</option>
                        ))}
                      </select>
                      {errors.classId && (
                        <p className="text-sm text-red-600">{errors.classId}</p>
                      )}
                    </div>

                    <Input
                      label="Due Date"
                      type="datetime-local"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleInputChange}
                      error={errors.dueDate}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Maximum Score"
                      type="number"
                      name="maxScore"
                      value={formData.maxScore}
                      onChange={handleNumberChange}
                      error={errors.maxScore}
                      min={1}
                      max={1000}
                      required
                    />

                    <Input
                      label="Late Penalty (points per day)"
                      type="number"
                      name="latePenalty"
                      value={formData.latePenalty}
                      onChange={handleNumberChange}
                      error={errors.latePenalty}
                      min={0}
                      disabled={!formData.allowLateSubmission}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="allowLateSubmission"
                      name="allowLateSubmission"
                      checked={formData.allowLateSubmission}
                      onChange={handleCheckboxChange}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <label htmlFor="allowLateSubmission" className="text-sm text-gray-700">
                      Allow late submissions
                    </label>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Instructions & Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Detailed Instructions
                    </label>
                    <textarea
                      name="instructions"
                      value={formData.instructions}
                      onChange={handleInputChange}
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Provide detailed instructions, requirements, and grading criteria"
                    />
                    <p className="text-sm text-gray-500">
                      {formData.instructions.length}/2000 characters
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Attachments (Optional)
                    </label>
                    <p className="text-sm text-gray-500 mb-2">
                      Upload any supporting files, rubrics, or reference materials
                    </p>
                    {/* File upload component would go here */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="text-gray-500">Drop files here or click to upload</p>
                      <p className="text-sm text-gray-400 mt-1">Max 10MB per file</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  isLoading={isLoading}
                  disabled={isLoading}
                >
                  Create Assignment
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};
