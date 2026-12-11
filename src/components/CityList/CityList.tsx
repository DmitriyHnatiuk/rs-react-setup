import type { CityDataType } from '../../types/weather';
import { CityItem } from './CityItem';

import style from './style.module.css';

type PropsType = {
  list: CityDataType[] | null;
};

export default function CityList({ list }: PropsType) {
  if (list === null) return;
  return list.length > 0 ? (
    <ul className={style.cityList}>
      {list.map((el) => (
        <CityItem city={el} key={el.id} />
      ))}
    </ul>
  ) : (
    <p className={style.notFound}>City not found. Please check the spelling.</p>
  );
}
