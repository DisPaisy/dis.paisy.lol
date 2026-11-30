import { useEffect, useState } from 'react'
import { dayjs } from '@utils/dayjs'

const now = () => dayjs().tz()

const events = {
  christmas: [25, 12],
  newYear: [1, 1],
  birthday: [14, 7],
}


const Time = () => {
  const [date, setDate] = useState(now())
  const [userTz, setUserTz] = useState<string | null>(null)

  const currentEvent = Object.entries(events)
    .filter((entry) => entry[1][0] === date.date() && entry[1][1] === date.month() + 1)
    .flat()[0] as string

  useEffect(() => {
    setUserTz(Intl.DateTimeFormat().resolvedOptions().timeZone)
    const timer = setInterval(() => setDate(now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const local = userTz ? date.tz(userTz) : null
  const showLocal = local !== null && local.utcOffset() !== date.utcOffset()

  return (
    <p className="inline">
      {date.format('MMMM Do, YYYY • hh:mm:ss A')}{' '}
      {showLocal && (
        <span className="opacity-70" title={userTz!}>
          ({local.format('hh:mm:ss A z')}){' '}
        </span>
      )}
      {currentEvent && (
        <span className="font-bold">
          —{' '}
          {
            {
              christmas: 'Merry Christmas!',
              newYear: 'Happy New Year!',
              birthday: 'Happy Birthday to me!',
            }[currentEvent]
          }
        </span>
      )}
    </p>
  )
}

export default Time
