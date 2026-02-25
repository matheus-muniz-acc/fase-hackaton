import React from 'react';
import { Shield, AlertTriangle, AlertCircle, Info } from 'lucide-react';

const severityConfig = {
  High: {
    color: 'red',
    bgColor: 'bg-red-100',
    textColor: 'text-red-800',
    borderColor: 'border-red-500',
    icon: AlertTriangle
  },
  Medium: {
    color: 'yellow',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-800',
    borderColor: 'border-yellow-500',
    icon: AlertCircle
  },
  Low: {
    color: 'blue',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-500',
    icon: Info
  }
};

const strideCategories = {
  'Spoofing': { icon: '🎭', color: 'purple' },
  'Tampering': { icon: '🔧', color: 'orange' },
  'Repudiation': { icon: '🚫', color: 'pink' },
  'Information Disclosure': { icon: '📢', color: 'cyan' },
  'Denial of Service': { icon: '⛔', color: 'red' },
  'Elevation of Privilege': { icon: '⬆️', color: 'indigo' }
};

const ThreatCard = ({ threat }) => {
  const severityInfo = severityConfig[threat.severity] || severityConfig.Medium;
  const categoryInfo = strideCategories[threat.category] || { icon: '🔒', color: 'gray' };
  const SeverityIcon = severityInfo.icon;

  return (
    <div className={`border-l-4 ${severityInfo.borderColor} bg-white rounded-lg shadow-md p-4 mb-4`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{categoryInfo.icon}</span>
          <h3 className="font-semibold text-lg text-gray-800">{threat.category}</h3>
        </div>
        <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${severityInfo.bgColor}`}>
          <SeverityIcon className={`w-4 h-4 ${severityInfo.textColor}`} />
          <span className={`text-sm font-medium ${severityInfo.textColor}`}>
            {threat.severity}
          </span>
        </div>
      </div>
      
      <p className="text-gray-700 mb-3">{threat.threat}</p>
      
      {threat.affectedComponents && threat.affectedComponents.length > 0 && (
        <div className="mb-3">
          <p className="text-sm font-medium text-gray-600 mb-1">Affected Components:</p>
          <div className="flex flex-wrap gap-2">
            {threat.affectedComponents.map((component, idx) => (
              <span 
                key={idx}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
              >
                {component}
              </span>
            ))}
          </div>
        </div>
      )}
      
      <div className="bg-green-50 border border-green-200 rounded-md p-3">
        <p className="text-sm font-medium text-green-800 mb-1">Recommended Mitigation:</p>
        <p className="text-sm text-green-700">{threat.mitigation}</p>
      </div>
    </div>
  );
};

const AnalysisReport = ({ analysis }) => {
  if (!analysis) return null;

  const threatsByCategory = {};
  analysis.threats?.forEach(threat => {
    if (!threatsByCategory[threat.category]) {
      threatsByCategory[threat.category] = [];
    }
    threatsByCategory[threat.category].push(threat);
  });

  const severityCounts = {
    High: analysis.threats?.filter(t => t.severity === 'High').length || 0,
    Medium: analysis.threats?.filter(t => t.severity === 'Medium').length || 0,
    Low: analysis.threats?.filter(t => t.severity === 'Low').length || 0
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 mb-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <Shield className="w-10 h-10" />
          <h2 className="text-3xl font-bold">STRIDE Security Analysis</h2>
        </div>
        <p className="text-blue-100">{analysis.summary}</p>
        
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{severityCounts.High}</p>
            <p className="text-sm">High Severity</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{severityCounts.Medium}</p>
            <p className="text-sm">Medium Severity</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{severityCounts.Low}</p>
            <p className="text-sm">Low Severity</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(strideCategories).map(([category, info]) => {
          const threats = threatsByCategory[category] || [];
          if (threats.length === 0) return null;
          
          return (
            <div key={category}>
              <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center space-x-2">
                <span className="text-2xl">{info.icon}</span>
                <span>{category}</span>
                <span className="text-sm font-normal text-gray-500">({threats.length})</span>
              </h3>
              {threats.map((threat, idx) => (
                <ThreatCard key={idx} threat={threat} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AnalysisReport;
