import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function Description({ markdown }) {
  if (!markdown) return null;
  return (
    <div className="prose-museum">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
