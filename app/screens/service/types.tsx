import {ImageSourcePropType} from 'react-native';

export interface DropdownItem {
  id: number;
  title: string;
}

export interface CategoryCardTypes {
  id?: number;
  title: string;
  image: string;
  selectedId?: number | null;
  onSelect: (id: number, title: string) => void;
}
