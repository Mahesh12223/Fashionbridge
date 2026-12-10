import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeSizeGuide } from '../../redux/slices/uiSlice';
import { X, Ruler } from 'lucide-react';

export const SizeGuideModal = () => {
  const dispatch = useDispatch();
  const { isSizeGuideOpen, sizeGuideCategory } = useSelector((state) => state.ui);

  if (!isSizeGuideOpen) return null;

  return (
    <div className="modal-backdrop" onClick={() => dispatch(closeSizeGuide())}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '2rem' }}>
        <button className="modal-close-btn" onClick={() => dispatch(closeSizeGuide())}>
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <Ruler size={24} color="var(--color-primary)" />
          <h3 className="heading-serif" style={{ fontSize: '1.6rem', color: 'var(--color-primary)' }}>
            Apparel Size & Fit Guide ({sizeGuideCategory.toUpperCase()})
          </h3>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          All measurements are listed in inches and centimeters. For the best fit, measure yourself over undergarments.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1.5px solid var(--color-border)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Size</th>
                <th style={{ padding: '0.75rem 1rem' }}>Chest / Bust</th>
                <th style={{ padding: '0.75rem 1rem' }}>Waist</th>
                <th style={{ padding: '0.75rem 1rem' }}>Hips</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--color-surface)' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>XS / 36</td>
                <td style={{ padding: '0.75rem 1rem' }}>34 - 36" (86-91 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>28 - 30" (71-76 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>35 - 37" (89-94 cm)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-surface)' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>S / 38</td>
                <td style={{ padding: '0.75rem 1rem' }}>36 - 38" (91-96 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>30 - 32" (76-81 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>37 - 39" (94-99 cm)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-surface)' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>M / 40</td>
                <td style={{ padding: '0.75rem 1rem' }}>38 - 40" (96-101 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>32 - 34" (81-86 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>39 - 41" (99-104 cm)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-surface)' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>L / 42</td>
                <td style={{ padding: '0.75rem 1rem' }}>40 - 42" (101-106 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>34 - 36" (86-91 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>41 - 43" (104-109 cm)</td>
              </tr>
              <tr>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>XL / 44</td>
                <td style={{ padding: '0.75rem 1rem' }}>42 - 45" (106-114 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>36 - 39" (91-99 cm)</td>
                <td style={{ padding: '0.75rem 1rem' }}>43 - 46" (109-117 cm)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: '1.75rem', textAlign: 'right' }}>
          <button className="btn btn-primary btn-sm" onClick={() => dispatch(closeSizeGuide())}>
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
