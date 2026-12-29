import React, { FC, useState } from 'react';
import Select from '../Select';
import delete_icon from '/img/delete_icon.svg';
import move_icon from '/img/move_icon.svg';

interface VariantProps {
  value: string | File;
  input_type: string
  variant_id: number;
  is_true: boolean;
  onDelete: () => void;
  onUp: () => void;
  onDown: () => void;
  onChangeValue: (value: string | File) => void;
  onChangeType: (type: string) => void,
  onChangeIsTrue: () => void
}

const Variant: FC<VariantProps> = ({ variant_id, value, input_type, is_true, onDelete, onUp, onDown, onChangeValue, onChangeType, onChangeIsTrue }) => {
   
  return (
    <div
      id={`variant_${variant_id}`}
      key={variant_id.toString()}
      className="variant">
      {input_type == 'Text' ? 
        <input
        value={typeof value == 'string' ? value : ''}
        placeholder="Введите вариант ответа..." type="text"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChangeValue(e.target.value)}
        />
        : 
        <input type="file" onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChangeValue(e.target.value)}/>
      }
      <Select
        placeholder="Text"
        options={['Text', 'File']}
        onChange={val => onChangeType(val)}
        value={input_type}
      />
      <button className="delete-button" type="button" onClick={onDelete}>
        <img width={32} src={delete_icon} alt="delete" />
      </button>
      <button className="move-up-button" type="button" onClick={onUp}>
        <img width={32} src={move_icon} alt="up" />
      </button>
      <button className="move-down-button" type="button" onClick={onDown}>
        <img width={32} src={move_icon} alt="down" />
      </button>
      <input checked={is_true} onChange={onChangeIsTrue} type="checkbox" className='is-true-variant'/>
    </div>
  );
};

interface IVariantInput {
  id: number;
  value: string | File;
  input_type: string;
  is_true: boolean
}

const OneVariantForm: FC = () => {
  const [inputType, setInputType] = useState<string>('Text');

  const [variantsInputs, setVariantsInputs] = useState<IVariantInput[]>([]);

  const addInput = () => {
    setVariantsInputs(prev => [...prev, { value: '', input_type: 'Text', id: prev.length, is_true: false }]);
  };
  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
  };

  const onDelete = (variant_id: number) => {
    setVariantsInputs(prev => prev.filter(input => input.id != variant_id));
  };

  const onUp = (variant_id: number) => {
    setVariantsInputs(prev => {
    const index = prev.findIndex(item => item.id === variant_id);

    if (index <= 0) return prev;

    const arr = [...prev];

    [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];

    return arr;
    });
 };

  const onDown = (variant_id: number) => {
    setVariantsInputs(prev => {
    const index = prev.findIndex(item => item.id === variant_id);

    if (index === -1 || index === prev.length - 1) return prev;

    const arr = [...prev];

    [arr[index], arr[index + 1]] = [arr[index + 1], arr[index]];

    return arr;
    });
  };

  const onValueChange = (id: number, value: string | File) => {
  setVariantsInputs(prev =>
    prev.map(item =>
      item.id === id ? { ...item, value } : item
    )
  );
 };

 const onTypeChange = (id: number, type: string) => {
  setVariantsInputs(prev =>
    prev.map(item =>
      item.id === id
        ? { ...item, input_type: type, value: '' }
        : item
    )
  );
};

 const onIsTrueChange = (id: number) => {
  setVariantsInputs(prev => {
    const current = prev.find(item => item.id === id);

    if (!current) return prev;

    return prev.map(item => ({
      ...item,
      is_true: item.id === id ? !current.is_true : false
    }));
  });
 }

  return (
    <form onSubmit={e => handleSubmit(e)}>
      <span className="field-form">Вопрос</span>
      <div className="question-name-input">
        {inputType == 'Text' ? (
          <textarea placeholder="Введите вопрос..."></textarea>
        ) : (
          <input type="file" />
        )}
        <Select
          placeholder="Text"
          options={['Text', 'File']}
          onChange={val => setInputType(val)}
          value={inputType}
        />
      </div>
      <span className="field-form">Варианты ответа</span>
      {variantsInputs.map((input: IVariantInput) => (
        <Variant
          variant_id={input.id}
          value={input.value}
          input_type={input.input_type}
          is_true={input.is_true}
          onDelete={() => onDelete(input.id)}
          onUp={() => onUp(input.id)}
          onDown={() => onDown(input.id)}
          onChangeValue={(value) => onValueChange(input.id, value)}
          onChangeType={(type) => onTypeChange(input.id, type)}
          onChangeIsTrue={() => onIsTrueChange(input.id)}
        />
      ))}
      <div id='main-buttons'>
        <button id='add-variant' type="button" onClick={addInput}>
          Вариант ответа +
        </button>
        <button id='create-question' type='button'>
          Добавить вопрос на рабочий стол
        </button>
      </div>
    </form>
  );
};

export default OneVariantForm;
