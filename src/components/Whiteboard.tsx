import React, { useState, useEffect } from 'react';
import '../styles/whiteboard.css';

const Whiteboard: React.FC = () => {
  const [currentBoard, setCurrentBoard] = useState(1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentBoard < 3) {
        setCurrentBoard(currentBoard + 1);
      } else if (e.key === 'ArrowLeft' && currentBoard > 1) {
        setCurrentBoard(currentBoard - 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentBoard]);

  const showBoard = (boardNum: number) => {
    setCurrentBoard(boardNum);
  };

  const getBoardClass = (boardNum: number) => {
    if (boardNum === currentBoard) return 'whiteboard active';
    if (boardNum < currentBoard) return 'whiteboard slide-left';
    return 'whiteboard slide-right';
  };

  return (
    <div className="whiteboard-container">
      {/* Board 1: Inventory Optimization */}
      <div className={getBoardClass(1)} id="board1">
        <div className="metal-plate metal-plate-left" onClick={() => showBoard(1)}>Inventory</div>
        <div className="metal-plate metal-plate-center" onClick={() => showBoard(2)}>Planning</div>
        <div className="metal-plate metal-plate-right" onClick={() => showBoard(3)}>Executive</div>
        <div className="chalkboard-handle"></div>
        <div className="board-header">Inventory Optimization via Communication</div>
        <div className="board-subtitle">Dermasil: 25% revenue | 20M → 50M units | 6 SKUs @ $1</div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <div className="section-title color-red">BEFORE - No Communication</div>
          <div className="color-red" style={{ fontSize: '15px', fontWeight: 'bold' }}>→ Program expansion at risk</div>
        </div>

        <div className="divider"></div>

        <div className="section">
          <div className="post-it-container">
            <div className="dept-item">
              <div className="dept-header color-orange">PACKAGING VENDOR</div>
              <div className="post-it yellow">
                <ul>
                  <li className="color-red">No POs sent</li>
                  <li className="color-red">3-week shortages halted production</li>
                  <li className="color-red">Reactive procurement</li>
                </ul>
              </div>
            </div>

            <div className="dept-item">
              <div className="dept-header color-blue">FACTORY</div>
              <div className="post-it blue">
                <ul>
                  <li className="color-red">Produces without demand data</li>
                  <li className="color-red">Wrong packaging received</li>
                  <li className="color-red">Orders exceed production capacity</li>
                  <li className="color-red">Which order to prioritize?</li>
                </ul>
              </div>
            </div>

            <div className="dept-item">
              <div className="dept-header" style={{ color: '#f57c00' }}>WAREHOUSE</div>
              <div className="post-it orange">
                <ul>
                  <li className="color-red">10 days actual / 2-day ship window</li>
                  <li className="color-red">Calls for pickup / orders not ready</li>
                  <li className="color-red">Can't support 1M+/week</li>
                </ul>
              </div>
            </div>

            <div className="dept-item">
              <div className="dept-header color-green">PLANNING</div>
              <div className="post-it green">
                <span className="plan-icon">📋</span>
                <ul>
                  <li className="color-red">Plans not shared by others</li>
                  <li className="color-red">Plans received in wrong format</li>
                  <li className="color-red">100% fill rate / excess inventory</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="divider" style={{ marginTop: '8px', marginBottom: 0 }}></div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '4px 0', position: 'absolute', zIndex: 10 }}>
          <div className="section-title color-green">AFTER - Integrated Network</div>
        </div>

        <div className="section" style={{ marginTop: '4px' }}>
          <div className="hub-container">
            <img src="https://i.ibb.co/6JR0qdwh/Picture8.png" alt="Integrated Network" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '430px', height: '430px', zIndex: 0 }} />

            <div className="dept-post-top">
              <div className="dept-item">
                <div className="dept-header color-orange">PACKAGING VENDOR</div>
                <div className="post-it yellow">
                  <span className="plan-icon">📋</span>
                  <ul>
                    <li className="color-green">Sync'd procurement to production</li>
                    <li className="color-green">3-month rolling + weekly confirm</li>
                    <li className="color-green">Zero shortage delays</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="dept-post-right">
              <div className="dept-item">
                <div className="dept-header color-blue">FACTORY</div>
                <div className="post-it blue">
                  <span className="plan-icon">📋</span>
                  <ul>
                    <li className="color-green">Min/max thresholds by SKU</li>
                    <li className="color-green">Container optimization: -7% freight</li>
                    <li className="color-green">3-6 month production plans shared</li>
                    <li className="color-green">Validated output reporting</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="dept-post-bottom">
              <div className="dept-item">
                <div className="dept-header" style={{ color: '#f57c00' }}>WAREHOUSE</div>
                <div className="post-it orange">
                  <span className="plan-icon">📋</span>
                  <ul>
                    <li className="color-green">Flow rack for velocity zones</li>
                    <li className="color-green">Orders ready in 2 days</li>
                    <li className="color-green">1M+/week protocols</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="dept-post-left">
              <div className="dept-item">
                <div className="dept-header color-green">PLANNING</div>
                <div className="post-it green">
                  <span className="plan-icon">📋</span>
                  <ul>
                    <li className="color-green">Order cycle adjustments</li>
                    <li className="color-green">Collaborating with customer on warehouse orders</li>
                    <li className="color-green">6 weeks supply / 125K units reduced</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'stretch' }}>
          <div className="results-box" style={{ flex: '0 0 68%', maxWidth: '68%', padding: '8px 12px', margin: 0, display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ margin: '0 0 2px 0' }}>RESULTS</h3>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ flex: '0 0 auto' }}>
                <div className="results-item color-blue">• Transformed a distressed program into a scalable growth business.</div>
                <div className="results-item color-blue">• Delivered 50 million units target one qtr early in 2023</div>
                <div className="results-item color-blue">• Unified all partners into a single high-performance supply network.</div>
                <div className="results-item color-blue">• Reduced inventory from nine to six W.O.S freeing 1.7 million units</div>
                <div className="results-item color-blue">• Surpassed one million units shipped within a single week</div>
              </div>

              <div style={{ flex: '0 0 auto', marginTop: '2px' }}>
                <svg width="45" height="105" viewBox="0 0 45 105" style={{ display: 'block' }}>
                  <polygon points="5,6 5,99 38,52.5" fill="#333" stroke="#333" strokeWidth="2"/>
                </svg>
              </div>

              <div style={{ flex: '0 0 auto', fontSize: '14px', fontWeight: 'bold', whiteSpace: 'nowrap', marginTop: '44px' }}>
                Siloed → Integrated
              </div>
            </div>
          </div>

          <a href="https://drive.google.com/file/d/1lkjOlcFh3NZe0_YuP0A3kg8w5CIM5pFu/view?usp=drive_link" style={{ flex: 1, textDecoration: 'none', display: 'flex' }} target="_blank" rel="noopener noreferrer">
            <div style={{ background: '#f5f5f5', padding: '12px', border: '2px dashed #666', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.3s', flex: 1, gap: '8px' }} onMouseOver={(e) => e.currentTarget.style.background = '#e8e8e8'} onMouseOut={(e) => e.currentTarget.style.background = '#f5f5f5'}>
              <img src="https://i.ibb.co/zh6fHQfr/pdf.jpg" alt="PDF" style={{ width: '60px', height: '60px' }} />
              <div style={{ color: '#333', fontSize: '13px', fontWeight: 'bold', textAlign: 'center' }}>Click on icon or PDF doc to open</div>
            </div>
          </a>
        </div>
      </div>

      {/* Board 2: Planning Maturity */}
      <div className={getBoardClass(2)} id="board2">
        <div className="metal-plate metal-plate-left" onClick={() => showBoard(1)}>Inventory</div>
        <div className="metal-plate metal-plate-center" onClick={() => showBoard(2)}>Planning</div>
        <div className="metal-plate metal-plate-right" onClick={() => showBoard(3)}>Executive</div>
        <div className="chalkboard-handle"></div>
        <div className="board-header">Shaping & Elevating Planning Maturity</div>
        <div className="board-subtitle">Travel Collection: 5 titles (2020) → 53 titles | 40% unit velocity</div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title" style={{ fontSize: '16px', marginTop: '2px' }}>PRODUCT LIFECYCLE: Travel Series</div></div>
            <div style={{ flex: 1, position: 'relative', height: '110px' }}>
              <img src="https://i.ibb.co/4ZNLyxDV/Miami-Beach-FFF.png" alt="Miami Beach Book" style={{ position: 'absolute', left: '5%', top: '5px', height: '100px', width: 'auto' }} />
              <div className="post-it yellow" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '32%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Launched 2020 with 5 titles</li>
                  <li style={{ marginBottom: '2px' }}>53-title portfolio drives 40% of units</li>
                  <li style={{ marginBottom: '2px' }}>Annual expansion: 5 titles</li>
                </ul>
              </div>

              <div className="post-it yellow" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '57%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Original titles -4% YoY</li>
                  <li style={{ marginBottom: '2px' }}>Market share declined 43% → 40%</li>
                  <li style={{ marginBottom: '2px' }}>Overall business +15%</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title" style={{ fontSize: '16px', marginTop: '2px' }}>ANALYSIS TOOLS</div></div>
            <div style={{ flex: 1, position: 'relative', height: '110px' }}>
              <img src="https://i.ibb.co/7JmdNpfs/Miami-Beach-Candle.png" alt="Miami Beach Candle" style={{ position: 'absolute', left: '5%', top: '5px', height: '100px', width: 'auto' }} />
              <div className="post-it blue" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '32%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Shopify platform data</li>
                  <li style={{ marginBottom: '2px' }}>Geographic segmentation</li>
                  <li style={{ marginBottom: '2px' }}>Clickstream tracking</li>
                </ul>
              </div>

              <div className="post-it blue" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '57%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>24% multi-item order rate</li>
                  <li style={{ marginBottom: '2px' }}>Candles: 7% attach rate to books</li>
                  <li style={{ marginBottom: '2px' }}>Traditional analytics missed these patterns</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title color-purple" style={{ fontSize: '16px', marginTop: '2px' }}>KEY INSIGHTS</div></div>
            <div style={{ flex: 1, position: 'relative', height: '110px' }}>
              <div className="post-it purple" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '32%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>24% multi-item order rate</li>
                  <li style={{ marginBottom: '2px' }}>Candles: 7% attach rate to books</li>
                  <li style={{ marginBottom: '2px' }}>Traditional analytics missed patterns</li>
                </ul>
              </div>

              <div className="post-it purple" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '57%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Consumer basket expansion signals</li>
                  <li style={{ marginBottom: '2px' }}>SKU architecture doesn't support behavior</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title" style={{ fontSize: '16px', marginTop: '2px' }}>STRATEGIC CHOICE: Packaging & Assembly</div></div>
            <div style={{ flex: 1, position: 'relative', height: '140px' }}>
              <img src="https://i.ibb.co/wFnTYC7p/Miami-Beach-Gift-Set.png" alt="Miami Beach Gift Set" style={{ position: 'absolute', left: '5%', top: '5px', height: '130px', width: 'auto' }} />
              <div style={{ position: 'absolute', left: '32%', fontWeight: 'bold', textAlign: 'center', fontSize: '12px', width: '165px', top: '5px' }}>Factory Pre-packaging</div>
              <div style={{ position: 'absolute', left: '57%', fontWeight: 'bold', textAlign: 'center', fontSize: '12px', width: '165px', top: '5px' }}>Warehouse Assembly</div>

              <div className="post-it pink" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '32%', top: '30px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Pre-configured sets at print</li>
                  <li style={{ marginBottom: '2px' }}>MOQ threshold unattainable</li>
                  <li style={{ marginBottom: '2px' }}>Fixed SKU inventory allocation</li>
                  <li style={{ marginBottom: '2px' }}>Carrying costs + SKU complexity</li>
                </ul>
              </div>

              <div className="post-it green" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '57%', top: '30px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Postponement assembly strategy</li>
                  <li style={{ marginBottom: '2px' }}>Demand-driven configuration</li>
                  <li style={{ marginBottom: '2px' }}>Consolidated inventory base</li>
                  <li style={{ marginBottom: '2px' }}>5% incremental cost</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title color-green" style={{ fontSize: '16px', marginTop: '2px' }}>SOLUTION IMPLEMENTED</div></div>
            <div style={{ flex: 1, position: 'relative', height: '110px' }}>
              <img src="https://i.ibb.co/hJh5gSG2/Florida-Gift-Set.png" alt="Florida Gift Set" style={{ position: 'absolute', left: '5%', top: '5px', height: '100px', width: 'auto' }} />
              <div className="post-it blue" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '32%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Source packaging components</li>
                  <li style={{ marginBottom: '2px' }}>Ship to warehouse</li>
                  <li style={{ marginBottom: '2px' }}>Bundle from existing inventory</li>
                  <li style={{ marginBottom: '2px' }}>Demand-signal driven</li>
                </ul>
              </div>

              <div className="post-it yellow" style={{ padding: '6px', width: '182px', height: '102px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '57%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Best-seller combinations 2 or 3 titles</li>
                  <li style={{ marginBottom: '2px' }}>Best-seller + candle pairings</li>
                  <li style={{ marginBottom: '2px' }}>Storage location</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'stretch' }}>
          <div className="results-box" style={{ flex: '0 0 60%', maxWidth: '60%', padding: '6px 8px', margin: 0 }}>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '14px' }}>RESULTS</h3>
            <div className="results-item color-green" style={{ fontSize: '11px' }}><strong>Collection increased 6 points</strong></div>
            <div style={{ marginTop: '6px', borderTop: '2px solid #2196F3', paddingTop: '4px' }}>
              <div style={{ fontSize: '11px', fontWeight: 'bold', marginBottom: '4px' }}>Maturity Evolution:</div>
              <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                <li style={{ fontSize: '10px', marginBottom: '2px', paddingLeft: '2px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0 }}>•</span>Integrate AI demand pattern forecasting
                </li>
                <li style={{ fontSize: '10px', marginBottom: '2px', paddingLeft: '2px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0 }}>•</span>Incorporate economic and demographic data
                </li>
                <li style={{ fontSize: '10px', marginBottom: '2px', paddingLeft: '2px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0 }}>•</span>Editorial assessment of Travel series initial launch
                </li>
                <li style={{ fontSize: '10px', marginBottom: '2px', paddingLeft: '2px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0 }}>•</span>Multi-channel marketing activation
                </li>
              </ul>
            </div>
          </div>

          <a href="https://drive.google.com/file/d/1AZblRSgn8cRCP3GX613QI0vy6xaXXFrF/view?usp=drive_link" style={{ flex: 1, textDecoration: 'none', display: 'flex' }} target="_blank" rel="noopener noreferrer">
            <div style={{ background: '#f5f5f5', padding: '10px', border: '2px dashed #666', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.3s', flex: 1, gap: '8px' }} onMouseOver={(e) => e.currentTarget.style.background = '#e8e8e8'} onMouseOut={(e) => e.currentTarget.style.background = '#f5f5f5'}>
              <img src="https://i.ibb.co/zh6fHQfr/pdf.jpg" alt="PDF" style={{ width: '55px', height: '55px' }} />
              <div style={{ color: '#333', fontSize: '12px', fontWeight: 'bold', textAlign: 'center' }}>Click on icon or PDF doc to open</div>
            </div>
          </a>
        </div>
      </div>

      {/* Board 3: Executive Presence */}
      <div className={getBoardClass(3)} id="board3">
        <div className="metal-plate metal-plate-left" onClick={() => showBoard(1)}>Inventory</div>
        <div className="metal-plate metal-plate-center" onClick={() => showBoard(2)}>Planning</div>
        <div className="metal-plate metal-plate-right" onClick={() => showBoard(3)}>Executive</div>
        <div className="chalkboard-handle"></div>
        <div className="board-header">Executive Presence & Strategic Communication</div>

        <div style={{ display: 'flex', alignItems: 'center', margin: '8px 0 4px 0' }}>
          <div style={{ width: '28%' }}></div>
          <div style={{ flex: 1, position: 'relative', height: '30px' }}>
            <div style={{ textAlign: 'center', width: '182px', position: 'absolute', left: '5%', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '30px', fontWeight: 'bold', fontSize: '14px', color: '#000' }}>
              ROYCE
            </div>
            <div style={{ textAlign: 'center', width: '182px', position: 'absolute', left: '38%', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '30px', fontWeight: 'bold', fontSize: '14px', color: '#000' }}>
              FANTASIA
            </div>
            <div style={{ textAlign: 'center', width: '182px', position: 'absolute', left: '71%', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '30px', fontWeight: 'bold', fontSize: '14px', color: '#000' }}>
              ASSOULINE
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title" style={{ fontSize: '16px', marginTop: '2px' }}>BUSINESS MODEL</div></div>
            <div style={{ flex: 1, position: 'relative', height: '140px' }}>

              <div className="post-it yellow" style={{ padding: '8px', width: '182px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '5%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Product: Hosiery</li>
                  <li style={{ marginBottom: '2px' }}>Portfolio: Branded + Private Label</li>
                  <li style={{ marginBottom: '2px' }}>DIV: Kids, Ladies, Men</li>
                  <li style={{ marginBottom: '2px' }}>Channel: Dept, Mass, Wholesale</li>
                  <li style={{ marginBottom: '2px' }}>Price: $7.99 - $59.99</li>
                </ul>
              </div>

              <div className="post-it purple" style={{ padding: '8px', width: '182px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '38%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Product: Beauty, Accessories</li>
                  <li style={{ marginBottom: '2px' }}>Portfolio: Branded + Private Label</li>
                  <li style={{ marginBottom: '2px' }}>DIV: Kids, Ladies</li>
                  <li style={{ marginBottom: '2px' }}>Channel: Dept, Mass, Wholesale</li>
                  <li style={{ marginBottom: '2px' }}>Price: $2.99 - $249</li>
                </ul>
              </div>

              <div className="post-it yellow" style={{ padding: '8px', width: '182px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '71%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Product: Books, Library Accessories</li>
                  <li style={{ marginBottom: '2px' }}>Portfolio: -</li>
                  <li style={{ marginBottom: '2px' }}>DIV: -</li>
                  <li style={{ marginBottom: '2px' }}>Channel: Ecom, Retail, Dept, Specialty</li>
                  <li style={{ marginBottom: '2px' }}>Price: $95 - $2,500</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title" style={{ fontSize: '16px', marginTop: '2px' }}>TECHNOLOGY</div></div>
            <div style={{ flex: 1, position: 'relative', height: '140px' }}>

              <div className="post-it pink" style={{ padding: '8px', width: '182px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '5%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>TOOL:</strong> Excel & XLOOKUP</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>FORECASTING:</strong> Demand Planning Solution</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>ERP:</strong> Envision</li>
                </ul>
              </div>

              <div className="post-it blue" style={{ padding: '8px', width: '182px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '38%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>TOOL:</strong> Excel & XLOOKUP</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>FORECASTING:</strong> Custom</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>ERP:</strong> Envision</li>
                </ul>
              </div>

              <div className="post-it green" style={{ padding: '8px', width: '182px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '64%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>TOOLS:</strong> Excel & Power BI</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>FORECASTING:</strong> NetSuite Demand Planning</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>ERP:</strong> Oracle NetSuite</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>APIs:</strong> External data collection</li>
                </ul>
              </div>

              <div className="post-it green" style={{ padding: '8px', width: '182px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '78%', top: '5px' }}>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>DATABASE:</strong> SQL</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>METHODS:</strong> Time series, ARIMA, pattern forecasting</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>AUTOMATION:</strong> n8n workflows with MCP multi-agents</li>
                  <li style={{ marginBottom: '2px' }}><strong style={{ fontSize: '11px' }}>AI PLATFORMS:</strong> Claude, Julius, OpenAI</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title color-purple" style={{ fontSize: '16px', marginTop: '2px' }}>OPERATIONAL FOUNDATION</div></div>
            <div style={{ flex: 1, position: 'relative', height: '140px' }}>

              <div className="post-it blue" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '1%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>BASELINE</div>
                <div style={{ margin: '0 0 4px 2px' }}>No structured review process</div>
                <div className="post-it-title" style={{ fontSize: '11px', margin: '4px 0 2px 0', fontWeight: 'bold' }}>ENGAGEMENT 2-12</div>
                <div style={{ margin: '0 0 0 2px' }}>Started with core roles and senior leaders. Fostered discussions for collective priorities.</div>
              </div>

              <div className="post-it purple" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '13%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>FRAMEWORK</div>
                <div style={{ margin: '0 0 0 2px' }}>Began with efficiency tracking. Expanded to plans and indicators. Integrated opportunities strategies.</div>
              </div>

              <div className="post-it pink" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '38%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>BASELINE</div>
                <div style={{ margin: '0 0 4px 2px' }}>No structured review process</div>
                <div className="post-it-title" style={{ fontSize: '11px', margin: '4px 0 2px 0', fontWeight: 'bold' }}>ENGAGEMENT 2-6</div>
                <div style={{ margin: '0 0 0 2px' }}>Aligned on projections</div>
              </div>

              <div className="post-it blue" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '50%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>FRAMEWORK</div>
                <div style={{ margin: '0 0 0 2px' }}>Initiated with tracking fundamentals. Layered in performance metrics & analysis. Enhanced with supply chain resilience.</div>
              </div>

              <div className="post-it purple" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '71%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>BASELINE</div>
                <div style={{ margin: '0 0 4px 2px' }}>No structured review process</div>
                <div className="post-it-title" style={{ fontSize: '11px', margin: '4px 0 2px 0', fontWeight: 'bold' }}>ENGAGEMENT 2-8</div>
                <div style={{ margin: '0 0 0 2px' }}>Engaged leaders and non-leaders. Demonstrated relevance for buy-in.</div>
              </div>

              <div className="post-it yellow" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '83%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>FRAMEWORK</div>
                <div style={{ margin: '0 0 0 2px' }}>Started with essential basics. Progressed to planning & opportunities. Enriched with future-oriented strategies.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="section" style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '28%' }}><div className="section-title color-green" style={{ fontSize: '16px', marginTop: '2px' }}>ORGANIZATIONAL IMPACT</div></div>
            <div style={{ flex: 1, position: 'relative', height: '140px' }}>

              <div className="post-it yellow" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '1%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '3px', fontWeight: 'bold' }}>NARRATIVE</div>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Delivered enterprise/channel views with sales outlooks</li>
                  <li style={{ marginBottom: '2px' }}>Conducted reviews for operational excellence</li>
                  <li style={{ marginBottom: '2px' }}>Enabled data-driven direction amid complexity</li>
                </ul>
              </div>

              <div className="post-it green" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '13%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '3px', fontWeight: 'bold' }}>OUTCOMES</div>
                <ul style={{ margin: 0, paddingLeft: '2px' }}>
                  <li style={{ marginBottom: '2px' }}>Delivered actionable, high-value information</li>
                  <li style={{ marginBottom: '2px' }}>Escalated challenges for resolution</li>
                  <li style={{ marginBottom: '2px' }}>Introduced innovative solutions</li>
                </ul>
              </div>

              <div className="post-it pink" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '38%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>NARRATIVE</div>
                <div style={{ margin: '0 0 0 2px' }}>Crafted insights by channel and sales. Highlighted operational health indicators. Transformed data into executive direction.</div>
              </div>

              <div className="post-it yellow" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '50%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>OUTCOMES</div>
                <div style={{ margin: '0 0 0 2px' }}>Validated insights through precision. Elevated issues for collaborative fixes. Promoted evidence-based action</div>
              </div>

              <div className="post-it green" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '71%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>NARRATIVE</div>
                <div style={{ margin: '0 0 0 2px' }}>Wove views with sales forecasts. Drove success through education. Delivered guiding narratives.</div>
              </div>

              <div className="post-it blue" style={{ padding: '8px', width: '165px', height: '130px', fontSize: '10px', lineHeight: '1.2', position: 'absolute', left: '83%', top: '5px' }}>
                <div className="post-it-title" style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>OUTCOMES</div>
                <div style={{ margin: '0 0 0 2px' }}>Provided reliable, insightful data. Channeled challenges to solutions. Bridged gaps with persuasive recommendations.</div>
              </div>

            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'stretch' }}>
          <div className="results-box" style={{ flex: '0 0 68%', maxWidth: '68%', padding: '6px 8px', margin: 0 }}>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '14px' }}>FOUNDATION</h3>
            <div className="results-item" style={{ fontSize: '10px', lineHeight: '1.4' }}>
              Tools that took years to learn or were expensive now sit in everyone's hands. Tasks that consumed weeks compress into hours. People should reach for the highest level and quality should rise with it. People need to think differently about what is possible.
            </div>
            <div className="results-item" style={{ fontSize: '10px', lineHeight: '1.4', marginTop: '4px' }}>
              For years, limitations were accepted as reality. Boundaries went unchallenged because the tools didn't exist to push them. Now they do. The question shifts from "can this be done?" to "what stops us from doing it?"
            </div>
            <div className="results-item" style={{ fontSize: '10px', lineHeight: '1.4', marginTop: '4px' }}>
              Problems demand solutions, not complaints. Take smart risks without fear - everything here can be solved. If I don't have the answer, I will find someone who knows.
            </div>
            <div className="results-item" style={{ fontSize: '10px', lineHeight: '1.4', marginTop: '4px' }}>
              Perfection on the first attempt isn't the goal. Iteration is. Failure teaches more than caution.
            </div>
          </div>

          <a href="https://drive.google.com/file/d/1gBKP_9MGLjk2YJT7JtaNgN2eHocKCQgJ/view?usp=drive_link" style={{ flex: 1, textDecoration: 'none', display: 'flex' }} target="_blank" rel="noopener noreferrer">
            <div style={{ background: '#f5f5f5', padding: '8px', border: '2px dashed #666', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.3s', flex: 1, gap: '6px' }} onMouseOver={(e) => e.currentTarget.style.background = '#e8e8e8'} onMouseOut={(e) => e.currentTarget.style.background = '#f5f5f5'}>
              <img src="https://i.ibb.co/zh6fHQfr/pdf.jpg" alt="PDF" style={{ width: '50px', height: '50px' }} />
              <div style={{ color: '#333', fontSize: '11px', fontWeight: 'bold', textAlign: 'center' }}>Click on icon or PDF doc to open</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Whiteboard;
