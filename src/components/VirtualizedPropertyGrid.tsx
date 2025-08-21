import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Property } from '@/types/property';
import PropertyCard from './PropertyCard';

interface VirtualizedPropertyGridProps {
  properties: Property[];
  viewMode: 'grid' | 'list';
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
}

const VirtualizedPropertyGrid: React.FC<VirtualizedPropertyGridProps> = ({
  properties,
  viewMode,
  itemHeight,
  containerHeight,
  overscan = 5
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  // Calculate items per row based on view mode
  const itemsPerRow = useMemo(() => {
    if (viewMode === 'list') return 1;
    
    // For grid view, calculate based on container width
    const containerWidth = containerRef.current?.clientWidth || 1200;
    if (containerWidth >= 1024) return 3; // lg
    if (containerWidth >= 768) return 2;  // md
    return 1; // sm
  }, [viewMode]);

  // Calculate total height and visible range
  const totalHeight = Math.ceil(properties.length / itemsPerRow) * itemHeight;
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    Math.ceil(properties.length / itemsPerRow),
    Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
  );

  // Get visible items
  const visibleItems = useMemo(() => {
    const items = [];
    for (let i = startIndex; i < endIndex; i++) {
      const startItemIndex = i * itemsPerRow;
      const endItemIndex = Math.min(startItemIndex + itemsPerRow, properties.length);
      const rowItems = properties.slice(startItemIndex, endItemIndex);
      
      if (rowItems.length > 0) {
        items.push({
          index: i,
          items: rowItems,
          top: i * itemHeight
        });
      }
    }
    return items;
  }, [properties, startIndex, endIndex, itemsPerRow, itemHeight]);

  // Handle scroll
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  // Update items per row when container width changes
  useEffect(() => {
    const handleResize = () => {
      // Force re-render by updating scroll position
      setScrollTop(prev => prev);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        height: containerHeight,
        overflow: 'auto',
        position: 'relative'
      }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {visibleItems.map(({ index, items, top }) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top,
              left: 0,
              right: 0,
              height: itemHeight,
              display: 'flex',
              gap: '1.5rem'
            }}
          >
            {items.map((property) => (
              <div
                key={property.id}
                style={{
                  flex: viewMode === 'list' ? 1 : '1 1 0%'
                }}
              >
                <PropertyCard
                  property={property}
                  viewMode={viewMode}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VirtualizedPropertyGrid;
