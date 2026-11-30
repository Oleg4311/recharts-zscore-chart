'use client'

import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  DotProps,
} from 'recharts'
import { addZScore, isOutlier } from '../lib/zscore'
import styles from './styles/ZScoreLineChart.module.css'

type DataPoint = {
  name: string
  pv: number
  uv: number
  pvZ?: number
  uvZ?: number
}

const rawData: DataPoint[] = [
  { name: 'Page A', pv: 2400, uv: 4000 },
  { name: 'Page B', pv: 1398, uv: 3000 },
  { name: 'Page C', pv: 9800, uv: 2000 },
  { name: 'Page D', pv: 3908, uv: 2780 },
  { name: 'Page E', pv: 4800, uv: 1890 },
  { name: 'Page F', pv: 3800, uv: 2390 },
  { name: 'Page G', pv: 4300, uv: 3490 },
]

const processedData: DataPoint[] = addZScore(addZScore(rawData, 'pv'), 'uv')

interface DotPropsWithPayload extends DotProps {
  payload: DataPoint
}

const renderCustomDot = (zKey: 'pvZ' | 'uvZ', color: string) => (props: DotPropsWithPayload) => {
  const { cx, cy, payload } = props
  const z = payload[zKey]

  if (cx == null || cy == null) {
    return <circle key={`${zKey}-${payload.name}`} cx={0} cy={0} r={0} fill="transparent" style={{ display: 'none' }} />
  }

  const outlier = isOutlier(z)

  return (
    <circle
      key={`${zKey}-${payload.name}`}
      cx={cx}
      cy={cy}
      r={outlier ? 8 : 3}
      fill={outlier ? 'white' : color}
      stroke={outlier ? 'red' : 'none'}
      strokeWidth={outlier ? 2 : 0}
    />
  )
}

export default function ZScoreLineChart() {
  return (
    <div className={styles.chartWrapper}>
      <div className={styles.chartContainer}>
        <h2 className={styles.chartHeading}>SimpleLineChart</h2>
        <div className={styles.chartResponsive}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={processedData}
              margin={{ top: 5, right: 30, left: 20, bottom: 40 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip
                formatter={(value: any, name: string, props: any) => {
                  const zKey = `${name}Z`
                  const z = props.payload?.[zKey]
                  return [`${value} (z: ${z?.toFixed(2)})`, name]
                }}
              />
              <Legend verticalAlign="bottom" height={36} />
              <Line
                type="monotone"
                dataKey="pv"
                stroke="#8884d8"
                activeDot={{ r: 8 }}
                dot={renderCustomDot('pvZ', '#8884d8')}
              />
              <Line
                type="monotone"
                dataKey="uv"
                stroke="#82ca9d"
                dot={renderCustomDot('uvZ', '#82ca9d')}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
