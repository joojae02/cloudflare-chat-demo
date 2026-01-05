import { Hono } from 'hono'
import { partyserverMiddleware } from "hono-party";
import type { Env } from './Env';
import { ChatRoom } from './ChatRoom';

const app = new Hono<Env>()

app.get('/', (c) => c.text('Hello World'))

app.use(
	"*",
	partyserverMiddleware({
		onError: console.error,
	}),
);

export default app
export { ChatRoom }
