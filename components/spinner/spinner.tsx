import './spinner.css';

export default function Spinner({ fill }: { fill: string }) {
  // fill = lite or dark 
  return (
    <div className="spinner-wrapper">
      <svg className="spinner-svg" viewBox="25 25 50 50" width={20} height={20}>
        <circle
          className={`spinner-circle ${fill ? `stroke-${fill}` : 'stroke-white'}`} cx="50" cy="50" r="20" fill="none" strokeWidth="4" />
      </svg>
    </div>
  );
}
