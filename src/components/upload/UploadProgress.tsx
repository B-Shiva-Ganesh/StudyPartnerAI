interface UploadProgressProps {
  fileName: string;
  progress: number;
}

export default function UploadProgress({
  fileName,
  progress,
}: UploadProgressProps) {
  return (
    <div className="upload-progress">
      <div className="upload-progress-header">
        <span>{fileName}</span>
        <span>{progress}%</span>
      </div>
       
       <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}
