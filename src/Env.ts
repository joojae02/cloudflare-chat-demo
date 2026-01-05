import type { ChatRoom as ChatRoomDO } from "./ChatRoom";

export type Env = {
	Bindings: {
		ChatRoom: DurableObjectNamespace<ChatRoomDO>;
	};
};
