export default function DocumentCard({ doc }) {
  return (
    <div className="bg-white p-5 shadow rounded-lg border">
      <h2 className="font-semibold text-lg">{doc.fileName}</h2>
      <p className="text-sm text-gray-600">{doc.contentType}</p>

      {doc.snippet && (
        <p className="mt-2 text-gray-700 text-sm">
          {doc.snippet}
        </p>
      )}

      <a
        href={`http://localhost:8080/api/documents/${doc.id}/download`}
        className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
      >
        Download
      </a>
    </div>
  );
}
