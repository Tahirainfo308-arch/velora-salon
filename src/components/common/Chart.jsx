import { Children, isValidElement } from 'react'

const WIDTH = 600
const HEIGHT = 240

function toNumber(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function getChildren(children, type) {
  return Children.toArray(children).filter((child) => isValidElement(child) && child.type === type)
}

function getChild(children, type) {
  return getChildren(children, type)[0]
}

function chartBounds(margin = {}) {
  return {
    top: margin.top ?? 10,
    right: margin.right ?? 12,
    bottom: margin.bottom ?? 26,
    left: margin.left ?? 38,
  }
}

function scaledMax(values) {
  const highest = Math.max(1, ...values.map((value) => Math.abs(toNumber(value))))
  return highest * 1.12
}

function formatTick(value, formatter) {
  if (typeof formatter === 'function') return formatter(value)
  return String(Math.round(value))
}

function linePath(points) {
  return points.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ')
}

function polarPoint(cx, cy, radius, angle) {
  const radians = ((angle - 90) * Math.PI) / 180
  return [cx + radius * Math.cos(radians), cy + radius * Math.sin(radians)]
}

function donutPath(cx, cy, outer, inner, start, end) {
  const large = end - start > 180 ? 1 : 0
  const [x1, y1] = polarPoint(cx, cy, outer, start)
  const [x2, y2] = polarPoint(cx, cy, outer, end)
  const [x3, y3] = polarPoint(cx, cy, inner, end)
  const [x4, y4] = polarPoint(cx, cy, inner, start)
  return `M${x1} ${y1} A${outer} ${outer} 0 ${large} 1 ${x2} ${y2} L${x3} ${y3} A${inner} ${inner} 0 ${large} 0 ${x4} ${y4} Z`
}

function AxisLabels({ data, dataKey, bounds, horizontal = false, formatter }) {
  if (!dataKey) return null
  const step = data.length > 8 ? Math.ceil(data.length / 6) : 1

  return (
    <g className="fill-current text-charcoal/45" style={{ fontSize: 10 }}>
      {data.map((row, index) => {
        if (index % step !== 0) return null
        const label = horizontal
          ? formatTick(row[dataKey], formatter)
          : formatTick(row[dataKey], formatter)
        return horizontal ? (
          <text key={`${dataKey}-${index}`} x={bounds.left - 6} y={bounds.top + index * 22 + 4} textAnchor="end">
            {label}
          </text>
        ) : (
          <text
            key={`${dataKey}-${index}`}
            x={bounds.left + (index / Math.max(1, data.length - 1)) * (WIDTH - bounds.left - bounds.right)}
            y={HEIGHT - 6}
            textAnchor="middle"
          >
            {label}
          </text>
        )
      })}
    </g>
  )
}

function YTicks({ max, bounds, formatter }) {
  return (
    <g className="fill-current text-charcoal/45" style={{ fontSize: 10 }}>
      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
        const value = max * ratio
        const y = HEIGHT - bounds.bottom - ratio * (HEIGHT - bounds.top - bounds.bottom)
        return (
          <text key={ratio} x={bounds.left - 6} y={y + 3} textAnchor="end">
            {formatTick(value, formatter)}
          </text>
        )
      })}
    </g>
  )
}

function GridLines({ bounds }) {
  return (
    <g stroke="currentColor" className="text-charcoal/10" strokeWidth={1}>
      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
        const y = HEIGHT - bounds.bottom - ratio * (HEIGHT - bounds.top - bounds.bottom)
        return <line key={ratio} x1={bounds.left} x2={WIDTH - bounds.right} y1={y} y2={y} />
      })}
    </g>
  )
}

export function ResponsiveContainer({ children }) {
  return <div className="h-full w-full">{children}</div>
}

export function CartesianGrid() {
  return null
}

export function XAxis() {
  return null
}

export function YAxis() {
  return null
}

export function Tooltip() {
  return null
}

export function Area() {
  return null
}

export function Bar() {
  return null
}

export function Line() {
  return null
}

export function Pie() {
  return null
}

export function Cell() {
  return null
}

export function AreaChart({ data = [], children, margin }) {
  const bounds = chartBounds(margin)
  const xAxis = getChild(children, XAxis)
  const yAxis = getChild(children, YAxis)
  const areas = getChildren(children, Area)
  const values = data.flatMap((row) => areas.map((area) => toNumber(row[area.props.dataKey])))
  const max = scaledMax(values)
  const plotWidth = WIDTH - bounds.left - bounds.right
  const plotHeight = HEIGHT - bounds.top - bounds.bottom

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="h-full w-full" role="img">
      <GridLines bounds={bounds} />
      {areas.map((area) => {
        const points = data.map((row, index) => [
          bounds.left + (index / Math.max(1, data.length - 1)) * plotWidth,
          HEIGHT - bounds.bottom - (toNumber(row[area.props.dataKey]) / max) * plotHeight,
        ])
        const fill = area.props.fill && area.props.fill !== 'transparent' ? area.props.fill : 'none'
        return (
          <g key={area.props.dataKey}>
            {fill !== 'none' && (
              <path
                d={`${linePath(points)} L${points.at(-1)?.[0] ?? bounds.left} ${HEIGHT - bounds.bottom} L${points[0]?.[0] ?? bounds.left} ${HEIGHT - bounds.bottom} Z`}
                fill={fill}
                fillOpacity={area.props.fillOpacity ?? 0.3}
              />
            )}
            <path
              d={linePath(points)}
              fill="none"
              stroke={area.props.stroke || '#760031'}
              strokeWidth={area.props.strokeWidth || 2}
              strokeDasharray={area.props.strokeDasharray}
            />
          </g>
        )
      })}
      <YTicks max={max} bounds={bounds} formatter={yAxis?.props.tickFormatter} />
      <AxisLabels data={data} dataKey={xAxis?.props.dataKey} bounds={bounds} />
    </svg>
  )
}

export function LineChart({ data = [], children, margin }) {
  const bounds = chartBounds(margin)
  const xAxis = getChild(children, XAxis)
  const yAxis = getChild(children, YAxis)
  const lines = getChildren(children, Line)
  const values = data.flatMap((row) => lines.map((line) => toNumber(row[line.props.dataKey])))
  const max = scaledMax(values)
  const plotWidth = WIDTH - bounds.left - bounds.right
  const plotHeight = HEIGHT - bounds.top - bounds.bottom

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="h-full w-full" role="img">
      <GridLines bounds={bounds} />
      {lines.map((line) => {
        const points = data.map((row, index) => [
          bounds.left + (index / Math.max(1, data.length - 1)) * plotWidth,
          HEIGHT - bounds.bottom - (toNumber(row[line.props.dataKey]) / max) * plotHeight,
        ])
        return (
          <path
            key={line.props.dataKey}
            d={linePath(points)}
            fill="none"
            stroke={line.props.stroke || '#760031'}
            strokeWidth={line.props.strokeWidth || 2}
          />
        )
      })}
      <YTicks max={max} bounds={bounds} formatter={yAxis?.props.tickFormatter} />
      <AxisLabels data={data} dataKey={xAxis?.props.dataKey} bounds={bounds} />
    </svg>
  )
}

export function BarChart({ data = [], children, margin, layout = 'horizontal' }) {
  const bounds = chartBounds(margin)
  const xAxis = getChild(children, XAxis)
  const yAxis = getChild(children, YAxis)
  const bars = getChildren(children, Bar)
  const values = data.flatMap((row) => bars.map((bar) => toNumber(row[bar.props.dataKey])))
  const max = scaledMax(values)
  const plotWidth = WIDTH - bounds.left - bounds.right
  const plotHeight = HEIGHT - bounds.top - bounds.bottom
  const isVertical = layout === 'vertical'

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="h-full w-full" role="img">
      <GridLines bounds={bounds} />
      {data.map((row, rowIndex) => {
        if (isVertical) {
          const height = Math.min(22, plotHeight / Math.max(1, data.length) - 6)
          const y = bounds.top + (rowIndex / Math.max(1, data.length)) * plotHeight
          return (
            <g key={`${row.name}-${rowIndex}`}>
              <text x={bounds.left - 6} y={y + height / 2 + 4} textAnchor="end" className="fill-current text-charcoal/55" style={{ fontSize: 9 }}>
                {row.name}
              </text>
              {bars.map((bar, barIndex) => {
                const width = (toNumber(row[bar.props.dataKey]) / max) * plotWidth
                return (
                  <rect
                    key={bar.props.dataKey}
                    x={bounds.left}
                    y={y + barIndex * (height + 2)}
                    width={width}
                    height={height}
                    rx={4}
                    fill={bar.props.fill || '#760031'}
                  />
                )
              })}
            </g>
          )
        }

        const groupWidth = plotWidth / Math.max(1, data.length)
        const barWidth = Math.max(4, (groupWidth * 0.6) / Math.max(1, bars.length))
        const x = bounds.left + rowIndex * groupWidth + groupWidth * 0.2
        return (
          <g key={`${row[xAxis?.props.dataKey]}-${rowIndex}`}>
            {bars.map((bar, barIndex) => {
              const height = (toNumber(row[bar.props.dataKey]) / max) * plotHeight
              return (
                <rect
                  key={bar.props.dataKey}
                  x={x + barIndex * barWidth}
                  y={HEIGHT - bounds.bottom - height}
                  width={barWidth - 2}
                  height={height}
                  rx={4}
                  fill={bar.props.fill || '#760031'}
                />
              )
            })}
          </g>
        )
      })}
      {!isVertical && <AxisLabels data={data} dataKey={xAxis?.props.dataKey} bounds={bounds} />}
      {isVertical && <YTicks max={max} bounds={bounds} formatter={yAxis?.props.tickFormatter} />}
      {!isVertical && <YTicks max={max} bounds={bounds} formatter={yAxis?.props.tickFormatter} />}
    </svg>
  )
}

export function PieChart({ children }) {
  const pie = getChild(children, Pie)
  if (!pie) return null
  const data = pie.props.data || []
  const colors = getChildren(pie.props.children, Cell).map((cell) => cell.props.fill)
  const total = data.reduce((sum, entry) => sum + toNumber(entry[pie.props.dataKey]), 0) || 1
  const padAngle = pie.props.paddingAngle ?? 0
  let angle = 0

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMid meet" className="h-full w-full" role="img">
      {data.map((entry, index) => {
        const sweep = (toNumber(entry[pie.props.dataKey]) / total) * 360
        const start = angle + padAngle / 2
        const end = angle + sweep - padAngle / 2
        angle += sweep
        if (end <= start) return null
        return (
          <path
            key={`${entry[pie.props.nameKey]}-${index}`}
            d={donutPath(WIDTH / 2, HEIGHT / 2, pie.props.outerRadius || 90, pie.props.innerRadius || 55, start, end)}
            fill={colors[index % colors.length] || '#760031'}
          />
        )
      })}
    </svg>
  )
}
