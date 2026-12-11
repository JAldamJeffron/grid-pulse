
import { useState } from 'react';
import jsonData from '../data/gridpulse_50_projects.json';

type Project = {
  projectName: string;
  location: string;
  health: string;
  [key: string]: unknown;
};

const projects = jsonData as Project[];

export const ProjectComparison = () => {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');

  const projectA = projects.find(p => p.projectName === first);
  const projectB = projects.find(p => p.projectName === second);

  return (
    <main style={{
      maxWidth: 1000,
      margin: '30px auto',
      padding: 24,
      fontFamily: 'Arial, sans-serif',
      color: '#243047'
    }}>
      <h1>Project Comparison</h1>
      <p>Compare two GridPulse projects side by side.</p>

      <section style={{
        display: 'flex',
        gap: 16,
        flexWrap: 'wrap',
        margin: '24px 0'
      }}>
        <label>
          First project
          <br />
          <select value={first} onChange={e => setFirst(e.target.value)}>
            <option value="">Choose a project</option>
            {projects.map((p, i) => (
              <option key={`${p.projectName}-${i}`} value={p.projectName}>
                {p.projectName}
              </option>
            ))}
          </select>
        </label>

        <label>
          Second project
          <br />
          <select value={second} onChange={e => setSecond(e.target.value)}>
            <option value="">Choose a project</option>
            {projects.map((p, i) => (
              <option key={`${p.projectName}-${i}`} value={p.projectName}>
                {p.projectName}
              </option>
            ))}
          </select>
        </label>
      </section>

      {projectA && projectB && first === second && (
        <p role="alert">Choose two different projects to compare.</p>
      )}

      {projectA && projectB && first !== second && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'left'
          }}>
            <thead>
              <tr>
                <th style={{ padding: 12 }}>Detail</th>
                <th style={{ padding: 12 }}>{projectA.projectName}</th>
                <th style={{ padding: 12 }}>{projectB.projectName}</th>
              </tr>
            </thead>
            <tbody>
              {([
                ['Location', projectA.location, projectB.location],
                ['Health status', projectA.health, projectB.health]
              ] as const).map(([label, a, b]) => (
                <tr key={label}>
                  <td style={{ padding: 12, borderTop: '1px solid #ddd' }}>
                    {label}
                  </td>
                  <td style={{ padding: 12, borderTop: '1px solid #ddd' }}>
                    {String(a ?? 'Not available')}
                  </td>
                  <td style={{ padding: 12, borderTop: '1px solid #ddd' }}>
                    {String(b ?? 'Not available')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(!projectA || !projectB) && (
        <p>Select two projects to view the comparison.</p>
      )}
    </main>
  );
};

export default ProjectComparison;
