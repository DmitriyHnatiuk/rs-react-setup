import style from './style.module.css';

type PropsType = {
  units: string;
  handlerUnit: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function UnitSwitch({ units, handlerUnit }: PropsType) {
  const isImperial = units === 'imperial';
  return (
    <label className={style.unitSwitch}>
      <span className={`${style} ${isImperial ? '' : style.active}`}>°C</span>
      <input
        type="checkbox"
        className={style.switchInput}
        checked={isImperial}
        onChange={handlerUnit}
      />
      <span className={`${style} ${isImperial ? style.active : ''}`}>°F</span>
    </label>
  );
}
