import React from 'react';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import { cn, formatDateTime } from '../../utils';

interface Certificate {
  id: string;
  classTitle: string;
  instructorName: string;
  completionDate: Date;
  grade: string;
  certificateId: string;
  skills: string[];
}

interface CertificateCardProps {
  certificate: Certificate;
  onDownload: (certificate: Certificate) => void;
  onShare?: (certificate: Certificate) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  onDownload,
  onShare
}) => {
  const getGradeColor = (grade: string) => {
    const numericGrade = parseFloat(grade);
    if (numericGrade >= 90) return 'text-green-600 bg-green-100';
    if (numericGrade >= 80) return 'text-blue-600 bg-blue-100';
    if (numericGrade >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* Certificate Preview */}
      <div className="bg-gradient-to-br from-primary-50 to-blue-50 p-6 border-b">
        <div className="text-center">
          <div className="inline-block p-8 bg-white rounded-lg shadow-lg border-4 border-primary-200">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Certificate of Completion</h3>
              <p className="text-sm text-gray-600 mb-1">This certifies that</p>
              <p className="text-lg font-semibold text-primary-600 mb-1">[Student Name]</p>
              <p className="text-sm text-gray-600 mb-3">has successfully completed</p>
              <p className="font-bold text-gray-900 text-sm leading-tight">{certificate.classTitle}</p>
              <p className="text-xs text-gray-500 mt-2">Awarded on {formatDateTime(certificate.completionDate)}</p>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Certificate Details */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">{certificate.classTitle}</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Instructor:</span>
                <p className="font-medium text-gray-900">{certificate.instructorName}</p>
              </div>
              <div>
                <span className="text-gray-600">Completed:</span>
                <p className="font-medium text-gray-900">{formatDateTime(certificate.completionDate)}</p>
              </div>
              <div>
                <span className="text-gray-600">Grade:</span>
                <span className={cn('px-2 py-1 rounded-full text-xs font-medium', getGradeColor(certificate.grade))}>
                  {certificate.grade}%
                </span>
              </div>
              <div>
                <span className="text-gray-600">Certificate ID:</span>
                <p className="font-mono text-xs text-gray-900">{certificate.certificateId}</p>
              </div>
            </div>
          </div>

          {/* Skills Earned */}
          {certificate.skills.length > 0 && (
            <div>
              <h5 className="font-medium text-gray-900 mb-2">Skills Demonstrated</h5>
              <div className="flex flex-wrap gap-2">
                {certificate.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-800 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t">
            <Button
              onClick={() => onDownload(certificate)}
              className="flex-1"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </Button>

            {onShare && (
              <Button
                variant="outline"
                onClick={() => onShare(certificate)}
                className="flex-1"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                Share
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
