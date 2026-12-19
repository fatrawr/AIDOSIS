import React from 'react';
import { Link, useParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getConsultation } from '../../services/patientService';
import { severityTone, statusTone } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import { cardTitle, chips, eyebrow, linkCls, rowCls, twoCol } from '../../components/ui/styles';
import { buttonClass } from '../../components/ui/Button';

export default function HistoryDetail() {
  const { id } = useParams();
  const q = useQuery(() => getConsultation(id), [id]);

  return (
    <>
      <PageTitle title="Consultation detail" action={<Link className={buttonClass('outline')} to={`/patient/consult/${id}`}>View transcript</Link>} />
      <Async q={q}>
        {(d) => (
          <div className={twoCol}>
            <Card>
              <span className={eyebrow}>EXTRACTED SYMPTOMS</span>
              <div className={chips}>{(d.symptoms || []).map((s) => <Tag key={s} tone="mint">{s}</Tag>)}</div>
              <span className={eyebrow}>BIOBERT PREDICTIONS</span>
              {(d.predictions || []).map((p) => (
                <div className={rowCls} key={p.disease}>
                  <strong>{p.disease}</strong>
                  <span>{Math.round(p.confidence * 100)}% confidence</span>
                </div>
              ))}
              <span className={eyebrow}>SEVERITY</span>
              <h3 className={cardTitle}><Tag tone={severityTone(d.severity)}>{d.severity}</Tag></h3>
            </Card>
            <Card>
              <span className={eyebrow}>RAG SOURCES</span>
              {(d.sources || []).map((s) => (
                <div className={rowCls} key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className={linkCls}>{s.name}</a>
                </div>
              ))}
              <span className={eyebrow}>SUPERVISOR AUDIT</span>
              <h3 className={cardTitle}>{d.audit_status && <Tag tone={statusTone(d.audit_status)}>{d.audit_status}</Tag>}</h3>
            </Card>
          </div>
        )}
      </Async>
    </>
  );
}
