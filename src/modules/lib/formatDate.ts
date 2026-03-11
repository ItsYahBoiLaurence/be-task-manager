import { format } from 'date-fns'

export default (time: Date) => format(new Date(time), "yyy-MM-dd hh:mm a")