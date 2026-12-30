import { FC, useState, useEffect, useId } from "react";

interface Props {
  value: File | null;
  onChange: (file: File | null) => void;
}

const FileUploader: FC<Props> = ({ value, onChange }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const inputId = useId();

  useEffect(() => {
    if (!value || !value.type.startsWith("image/")) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(value);
    setPreview(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;

    if (file && !file.type.startsWith("image/")) {
      e.target.value = "";
      onChange(null);
      return;
    }

    onChange(file);
  };

  return (
    <div className="file-uploader">
      <label htmlFor={inputId}>
        <p>Загрузите фото</p>
      </label>

      {preview && (
        <img
          width={42}
          height={42}
          className="preview-upload"
          src={preview}
          alt="Предпросмотр"
        />
      )}

      <input
        id={inputId}
        type="file"
        accept="image/*"
        onChange={handleChange}
      />
    </div>
  );
};

export default FileUploader;