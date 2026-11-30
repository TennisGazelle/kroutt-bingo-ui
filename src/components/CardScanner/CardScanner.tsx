import React, { useRef, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import Tesseract from 'tesseract.js';
import './CardScanner.css';

interface CardScannerProps {
  onScanComplete: (grid: number[][]) => void;
  open: boolean;
  onClose: () => void;
}

export function CardScanner({ onScanComplete, open, onClose }: CardScannerProps) {
  const [status, setStatus] = useState('Idle');
  const [progress, setProgress] = useState(0);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseGridFromText = (lines: Tesseract.Line[]): number[][] | null => {
    const numbers: number[] = [];

    lines.forEach((line) => {
      const lineNumbers = line.text.match(/\d+/g);
      lineNumbers?.forEach((value) => numbers.push(parseInt(value, 10)));
    });

    if (numbers.length < 24) {
      return null;
    }

    const grid: number[][] = [];
    let pointer = 0;

    for (let rowIndex = 0; rowIndex < 5; rowIndex += 1) {
      const row: number[] = [];
      for (let columnIndex = 0; columnIndex < 5; columnIndex += 1) {
        if (rowIndex === 2 && columnIndex === 2) {
          row.push(0);
        } else {
          row.push(numbers[pointer] || 0);
          pointer += 1;
        }
      }
      grid.push(row);
    }

    return grid;
  };

  const processImage = async (image: string) => {
    setStatus('Initializing OCR engine...');
    setProgress(0);

    try {
      const worker = await Tesseract.createWorker('eng', 1, {
        logger: (message) => {
          if (message.status === 'recognizing text') {
            setProgress(message.progress);
            setStatus(`Scanning... ${Math.round(message.progress * 100)}%`);
          } else {
            setStatus(message.status);
          }
        },
      });

      const result = await worker.recognize(image);
      const { text, lines } = result.data as unknown as {
        text: string;
        lines: Tesseract.Line[];
      };
      console.log('OCR Raw Text:', text);

      setStatus('Parsing grid...');
      const grid = parseGridFromText(lines);

      await worker.terminate();

      if (grid) {
        setStatus('Success!');
        onScanComplete(grid);
        onClose();
      } else {
        setStatus('Failed to detect a valid 5x5 grid. Try again with better lighting.');
      }
    } catch (error) {
      console.error(error);
      setStatus('Error processing image.');
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      if (loadEvent.target?.result) {
        const source = loadEvent.target.result as string;
        setImageSrc(source);
        processImage(source);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Scan Bingo Card</DialogTitle>
      <DialogContent className="scanner-content">
        <input
          ref={fileInputRef}
          className="scanner-file-input"
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileSelect}
        />

        {!imageSrc && (
          <Button
            variant="contained"
            size="large"
            onClick={() => fileInputRef.current?.click()}
            sx={{ py: 4, width: '100%' }}
          >
            📸 Take Photo / Upload
          </Button>
        )}

        {imageSrc && (
          <Box className="scanner-image-preview">
            <img src={imageSrc} alt="Preview" />
          </Box>
        )}

        <Box className="scanner-status">
          <Typography variant="body1" gutterBottom>
            {status}
          </Typography>
          {status !== 'Idle' && <CircularProgress variant="determinate" value={progress * 100} />}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        {imageSrc && (
          <Button onClick={() => { setImageSrc(null); setStatus('Idle'); }}>
            Retake
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
