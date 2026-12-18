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
  },
  {
    title: 'COMP2521',
    icon: GraphStar,
  },
  {
    title: 'COMP3311',
    icon: Database,
  },
];

export default dummyTopics;
