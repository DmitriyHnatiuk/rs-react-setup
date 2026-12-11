import type { CityDataType } from '../../types/weather';
import style from './style.module.css';

type PropsType = {
  city: CityDataType;
};
export function CityItem({ city }: PropsType) {
  return (
    <li className={style.city}>
      <p>
        Country: <span>{city.country ?? '___'}</span>
      </p>

      <p>
        City: <span>{city.name}</span>
      </p>
    </li>
  );
}
