import type { CityDataType } from '../../types/weather';
import { Button } from '../Button/Button';
import { CityItem } from './CityItem';

import style from './style.module.css';

type PropsType = {
  list: CityDataType[] | null;
  onSelect: (c: CityDataType) => void;
};

export default function CityList({ list, onSelect }: PropsType) {
  if (list === null) return;
  return list.length > 0 ? (
    <ul className={style.cityList}>
      {list.map((el) => (
        <CityItem key={el.id}>
          <Button onClick={() => onSelect(el)}>
            <p>
              Country: <span>{el.country ?? '___'}</span>
            </p>
            <p>
              City: <span>{el.name}</span>
            </p>
          </Button>
        </CityItem>
      ))}
    </ul>
  ) : (
    <p className={style.notFound}>City not found. Please check the spelling.</p>
  );
}
