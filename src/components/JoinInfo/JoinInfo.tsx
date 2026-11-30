import { Button } from '@mui/material';
import { QRCodeSVG } from 'qrcode.react';
import './JoinInfo.css';

interface JoinInfoProps {
  openScanner: () => void;
  qrValue: string;
}

export function JoinInfo({ openScanner, qrValue }: JoinInfoProps) {
  return (
    <section className="surface detail-panel join-panel" aria-labelledby="join-heading">
      <div className="join-copy">
        <h2 id="join-heading">Kroutt Bingo Night</h2>
        <p>Players: Watch your cards!</p>
        <p className="join-hint">Mark numbers as they appear on the big screen.</p>
      </div>
      <div className="join-well" aria-label="QR code and join link">
        <QRCodeSVG value={qrValue} size={128} bgColor="#ffffff" fgColor="#30253f" />
        <small>{qrValue}</small>
      </div>
      <Button className="scan-button" variant="text" onClick={openScanner}>
        📷 Mobile Scan (Beta)
      </Button>
    </section>
  );
}
