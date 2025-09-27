import React from 'react';

import './Meta.scss';

type IconC = React.ComponentType<React.SVGProps<SVGSVGElement>>;

export type MetaItem = {
    key: React.Key;
    text: React.ReactNode;
    icon?: IconC;
};

export function Meta({
    items,
    separator = '•',
}: {
    items: MetaItem[];
    separator?: React.ReactNode;
}) {
    return (
        <div className="meta">
            {items.map((it, i) => {
                const Icon = it.icon;
                return (
                    <React.Fragment key={it.key}>
                        <span className="meta__item">
                            {Icon ? (
                                <Icon className="meta__icon" aria-hidden />
                            ) : null}
                            {it.text}
                        </span>
                        {separator && i < items.length - 1 && (
                            <span className="meta__sep" aria-hidden>
                                {separator}
                            </span>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}
