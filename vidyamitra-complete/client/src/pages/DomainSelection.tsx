import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Domain } from '@shared/types';
import { ArrowRight } from 'lucide-react';

export default function DomainSelection() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDomains = async () => {
      const response = await api.getDomains();
      if (response.success && response.data) {
        setDomains(response.data);
      }
    };
    fetchDomains();
  }, []);

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Select Your Domain</h1>
      <p className="text-gray-600 mb-8">Choose the industry or field you're interested in</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {domains.map((domain) => (
          <div
            key={domain.id}
            onClick={() => setSelected(domain.id)}
            className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
              selected === domain.id
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-primary-300'
            }`}
          >
            <div className="text-4xl mb-3">{domain.icon}</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{domain.name}</h3>
            <p className="text-sm text-gray-600">{domain.description}</p>
          </div>
        ))}
      </div>

      {selected && (
        <button
          onClick={() => navigate('/career/job-role', { state: { domainId: selected } })}
          className="btn-primary w-full md:w-auto flex items-center justify-center gap-2 mx-auto"
        >
          Continue to Job Roles
          <ArrowRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
