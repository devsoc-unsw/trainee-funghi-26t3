import { Database, GraphStar, LayoutGrid, Network } from 'lucide-react';
import type { Topic } from '../common/types';

const dummyTopics: Topic[] = [
  {
    title: 'All',
    icon: LayoutGrid,
  },
  {
    title: 'COMP3331',
    icon: Network,
    colour: '#ECC0C0',
  },
  {
    title: 'COMP2521',
    icon: GraphStar,
    colour: '#F3F1BA',
  },
  {
    title: 'COMP3311',
    icon: Database,
    colour: '#D0E3FF',
  },
];

export default dummyTopics;
