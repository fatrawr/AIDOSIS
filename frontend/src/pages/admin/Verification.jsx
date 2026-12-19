import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, ShieldCheck, Users } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { listPendingDoctors, reviewDoctor } from '../../services/adminService';
import Async from '../../components/ui/Async';
import Avatar from '../../components/ui/Avatar';
import Button, { buttonClass } from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import PageTitle from '../../components/ui/PageTitle';
import Stat from '../../components/ui/Stat';
import Tag from '../../components/ui/Tag';
import { cardTitle, statsGrid } from '../../components/ui/styles';

export default function Verification() {
  const q = useQuery(listPendingDoctors);

  async function review(id, decision) {
    await reviewDoctor(id, { decision });
    q.reload();
  }

  return (
    <>
      <PageTitle title="User & Doctor Verification" subtitle="Review credential submissions before granting doctor portal access." />
      <Async q={q}>
        {(d) => (
          <>
            <div className={statsGrid}>
              <Stat label="PENDING REVIEW" icon={Clock} tone="yellow" value={d.counts?.pending ?? d.items.length} />
              <Stat label="VERIFIED DOCTORS" icon={ShieldCheck} tone="green" value={d.counts?.verified ?? 0} />
              <Stat label="REJECTED" icon={Users} value={d.counts?.rejected ?? 0} />
            </div>
            <Card>
              <div className="mb-2.5 flex items-center justify-between [&_h3]:mb-0"><h3 className={cardTitle}>Verification queue</h3><Tag tone="yellow">{d.items.length} pending</Tag></div>
              {d.items.length ? d.items.map((doc) => (
                <div className="flex flex-wrap items-center gap-[13px] border-t border-[#edf1f2] py-4" key={doc.id}>
                  <Avatar name={doc.name} />
                  <div className="min-w-[60%] flex-1"><strong className="text-[13px]">{doc.name}</strong><p className="mt-1 text-[11px] text-[#74858c]">{[doc.specialty, doc.clinic].filter(Boolean).join(' · ')}</p></div>
                  <Link className={buttonClass('outline')} to={`/admin/verification/${doc.id}`}>Review credentials</Link>
                  <Button onClick={() => review(doc.id, 'approve')}>Approve</Button>
                  <Button variant="danger" onClick={() => review(doc.id, 'reject')}>Reject</Button>
                </div>
              )) : <EmptyState icon={CheckCircle2} title="Queue is clear" text="No doctor credentials are waiting for review." />}
            </Card>
          </>
        )}
      </Async>
    </>
  );
}
