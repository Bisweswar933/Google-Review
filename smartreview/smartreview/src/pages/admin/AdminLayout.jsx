import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Plus, QrCode, Upload } from 'lucide-react';
import Brand from '../../components/Brand';
import { useBusinesses } from '../../hooks/useBusinesses';
import { useSeo } from '../../hooks/useSeo';
import { downloadFile } from '../../utils/browser';

export default function AdminLayout() {
  const { list, hasChanges, discard } = useBusinesses();
  useSeo('Admin — SmartReview', '', true);

  const publish = () => {
    const code = `// PUBLISHED businesses: these are live for every visitor.\n// Admin > "Publish" downloads a new copy of this file. Replace this one and redeploy.\nexport const businesses = ${JSON.stringify(list, null, 2)};\n`;
    const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    downloadFile(url, 'businesses.js');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="admin">
      <aside className="side">
        <Brand />
        <nav>
          <NavLink to="/admin" end><LayoutDashboard size={18} /> Overview</NavLink>
          <NavLink to="/admin/new"><Plus size={18} /> Add business</NavLink>
          <NavLink to="/admin/qr"><QrCode size={18} /> QR generator</NavLink>
        </nav>
      </aside>
      <main className="admin-main">
        <p className="notice">
          Changes here are saved in <strong>this browser only</strong> (localStorage). They do not sync to other devices, and customers cannot see them until you publish. This dashboard has no login.
        </p>
        {hasChanges && (
          <div className="publish" role="status">
            <div>
              <strong>You have unpublished changes.</strong>
              <p>Download the file, replace <code>src/data/businesses.js</code> with it, then redeploy.</p>
            </div>
            <button type="button" className="btn" onClick={publish}><Upload size={16} /> Publish: download businesses.js</button>
            <button type="button" className="link" onClick={() => window.confirm('Discard all changes saved in this browser?') && discard()}>Discard changes</button>
          </div>
        )}
        <Outlet />
      </main>
    </div>
  );
}
