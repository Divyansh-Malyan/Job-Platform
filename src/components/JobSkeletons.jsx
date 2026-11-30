export default function JobSkeletons({ count = 5 }) {
  return <><span role="status" className="loading-announcement">Loading jobs…</span>
    {Array.from({ length: count }, (_, i) => <div aria-hidden="true" className="job-card job-skeleton" key={i}>
      <i /><i /><i />
    </div>)}</>;
}
