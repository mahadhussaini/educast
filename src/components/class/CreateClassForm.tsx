import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../layout/Layout';
import { InstructorSidebar } from '../layout/InstructorSidebar';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { validateRequired, validateMinLength, validateMaxLength } from '../../utils/validation';

interface CreateClassFormData {
  title: string;
  description: string;
  scheduledAt: string;
  duration: number;
  maxStudents: number;
  tags: string[];
  thumbnail?: File;
}

export const CreateClassForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreateClassFormData>({
    title: '',
    description: '',
    scheduledAt: '',
    duration: 60,
    maxStudents: 25,
    tags: [],
    thumbnail: undefined,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, thumbnail: file }));
    }
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !formData.tags.includes(tag) && formData.tags.length < 5) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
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
                     validateMinLength(formData.description, 20) ||
                     validateMaxLength(formData.description, 500);
    if (descError) newErrors.description = descError;

    // Scheduled date validation
    if (!formData.scheduledAt) {
      newErrors.scheduledAt = 'Please select a date and time';
    } else {
      const selectedDate = new Date(formData.scheduledAt);
      const now = new Date();
      if (selectedDate <= now) {
        newErrors.scheduledAt = 'Class must be scheduled in the future';
      }
    }

    // Duration validation
    if (formData.duration < 30) {
      newErrors.duration = 'Minimum duration is 30 minutes';
    } else if (formData.duration > 240) {
      newErrors.duration = 'Maximum duration is 4 hours';
    }

    // Max students validation
    if (formData.maxStudents < 5) {
      newErrors.maxStudents = 'Minimum 5 students required';
    } else if (formData.maxStudents > 100) {
      newErrors.maxStudents = 'Maximum 100 students allowed';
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

      // In a real app, you'd send this data to your backend
      console.log('Creating class:', formData);

      // Navigate back to dashboard
      navigate('/instructor/dashboard');
    } catch (error) {
      console.error('Error creating class:', error);
      setErrors({ general: 'Failed to create class. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/instructor/dashboard');
  };

  return (
    <Layout sidebar={<InstructorSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Create New Class</h1>
            <p className="mt-2 text-gray-600">Set up a new live class for your students</p>
          </div>

          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle>Class Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {errors.general && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    {errors.general}
                  </div>
                )}

                <Input
                  label="Class Title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  error={errors.title}
                  placeholder="Enter class title"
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
                    placeholder="Describe what students will learn in this class"
                    required
                  />
                  {errors.description && (
                    <p className="text-sm text-red-600">{errors.description}</p>
                  )}
                  <p className="text-sm text-gray-500">
                    {formData.description.length}/500 characters
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Scheduled Date & Time"
                    type="datetime-local"
                    name="scheduledAt"
                    value={formData.scheduledAt}
                    onChange={handleInputChange}
                    error={errors.scheduledAt}
                    required
                  />

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Duration (minutes) <span className="text-red-500 ml-1">*</span>
                    </label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleNumberChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value={30}>30 minutes</option>
                      <option value={45}>45 minutes</option>
                      <option value={60}>1 hour</option>
                      <option value={90}>1.5 hours</option>
                      <option value={120}>2 hours</option>
                      <option value={180}>3 hours</option>
                      <option value={240}>4 hours</option>
                    </select>
                    {errors.duration && (
                      <p className="text-sm text-red-600">{errors.duration}</p>
                    )}
                  </div>
                </div>

                <Input
                  label="Maximum Students"
                  type="number"
                  name="maxStudents"
                  value={formData.maxStudents}
                  onChange={handleNumberChange}
                  error={errors.maxStudents}
                  min={5}
                  max={100}
                  helperText="Between 5-100 students"
                  required
                />

                {/* Tags */}
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {formData.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary-100 text-primary-800"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="ml-1 text-primary-600 hover:text-primary-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  {formData.tags.length < 5 && (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyPress={handleTagKeyPress}
                        placeholder="Add a tag"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                      />
                      <Button
                        type="button"
                        onClick={addTag}
                        variant="outline"
                        size="sm"
                        disabled={!tagInput.trim() || formData.tags.includes(tagInput.trim())}
                      >
                        Add
                      </Button>
                    </div>
                  )}
                  <p className="text-sm text-gray-500">
                    Add up to 5 tags to help students find your class
                  </p>
                </div>

                {/* Thumbnail Upload */}
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Class Thumbnail (Optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <p className="text-sm text-gray-500">
                    Upload a thumbnail image for your class (max 5MB)
                  </p>
                </div>

                <div className="flex justify-end space-x-4 pt-6 border-t">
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
                    Create Class
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </div>
    </Layout>
  );
};
