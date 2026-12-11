import type { ReactNode } from 'react';
import type { CityDataType } from '../../types/weather';
import CityList from '../CityList/CityList';

type PropsType = {
  cities: CityDataType[] | null;
  children?: ReactNode;
};
export function WeatherBoard({ cities, children }: PropsType) {
  return (
    <>
      {children}
      <CityList list={cities} />
    </>
  );
}
