import { useState, useEffect } from "react";

export function TestPage() {
  const [data, setData] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8000/domains');
        const result = await response.json();
        console.log('API Response:', result);
        setData(result);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test Page</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <p>Domains found: {data.length}</p>
          <ul>
            {data.map((domain, index) => (
              <li key={index}>{domain}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
