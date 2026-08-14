import { NavigationData } from '@/components/utils/componentTypes';
import { client } from './client';
import { navigationQuery } from './queries/navigation';

export async function getNavigation(): Promise<NavigationData | null> {
  return client.fetch<NavigationData | null>(navigationQuery);
}
