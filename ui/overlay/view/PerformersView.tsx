import { useAuthenticatedUrl } from '../hooks/useAuthenticatedUrl';
import { useMemo } from 'react';

import './PerformersView.scss';

interface Props {
    performers: {
        id: string;
        image_path: string;
        name: string;
        favorite: boolean;
        scene_count: number;
    }[];
}

export function PerformersView({ performers }: Props) {
    const auth = useAuthenticatedUrl();
    const sorted = useMemo(() => {
        return [...performers].sort((a, b) => {
            if (b.scene_count !== a.scene_count) {
                return b.scene_count - a.scene_count;
            }
            if (a.favorite !== b.favorite) {
                return a.favorite ? -1 : 1;
            }
            return a.name.localeCompare(b.name, undefined, {
                sensitivity: 'base',
            });
        });
    }, [performers]);
    return (
        <div className="performers">
            {sorted.map((performer) => (
                <div className="performer" key={performer.id}>
                    <div className="portrait">
                        <img
                            src={auth(performer.image_path)}
                            alt={performer.name}
                        />
                    </div>
                    <div className="performer-name">{performer.name}</div>
                </div>
            ))}
        </div>
    );
}
