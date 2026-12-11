import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ConversationPage from "./ConversationPage";
import { within } from "@testing-library/react";


describe("ConversationPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    localStorage.clear();
  });

  it('Renders messages between current user and selected user in chronological order', async () => {
    localStorage.setItem('token', 'testToken');
    const messageList = [
        {
          content: 'testMessage14',
          createdAt: '2026-12-11T10:49:10.244Z',
          id: '3cb42742-63f5-4cbe-a501-3595e2701d93',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage13',
          createdAt: '2026-12-11T10:49:10.240Z',
          id: 'd766b06c-e924-45b2-9618-c060eac8faac',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage12',
          createdAt: '2026-12-11T10:49:10.236Z',
          id: '8ce3a818-e205-409a-8257-af7584838b4f',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage11',
          createdAt: '2026-12-11T10:49:10.233Z',
          id: '097523d0-3252-4c2f-8b0a-90b1281113d9',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage10',
          createdAt: '2026-12-11T10:49:10.229Z',
          id: 'cd50171b-5541-4538-8754-3d1221248968',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage9',
          createdAt: '2026-12-11T10:49:10.225Z',
          id: '4326c570-86da-4624-b41c-159b919915a3',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage8',
          createdAt: '2026-12-11T10:49:10.222Z',
          id: 'f6aec69f-bd04-41e8-ac3b-71f7f0e3727e',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage7',
          createdAt: '2026-12-11T10:49:10.218Z',
          id: 'ae90fedf-60a5-4b0d-a7f8-7814922b3640',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage6',
          createdAt: '2026-12-11T10:49:10.214Z',
          id: '8bc9a0db-b325-4657-b87c-a80179bba17a',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage5',
          createdAt: '2026-12-11T10:49:10.207Z',
          id: 'bcab2f90-7799-4e4c-872b-0f00284f38b4',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        }
      ]
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: true,
        status: 200,
        json: async() => ({
            success: true,
            message: 'Conversation request successful',
            data: {
      user: {
        first_name: 'First',
        last_name: 'Last',
        username: 'myMessagesTest123!',
        email: 'realemail@test.com'
      },
      messages: messageList,
            }
        })
    })
    render(<ConversationPage />)
    expect(fetchSpy).toHaveBeenCalledOnce();
    expect(await screen.findByRole('list')).toBeInTheDocument();
    const displayList = screen.getAllByRole('listitem');
        expect(displayList).toHaveLength(messageList.length);
        // Referencing the messages this way so we know they appear in the order that they are coming from the backend
        messageList.forEach((message, index) => {
          const messageCard = within(displayList[index]);
          expect(messageCard.getByText(`User ${message.senderId} said:`)).toBeInTheDocument()
          expect(messageCard.getByText(message.content)).toBeInTheDocument()
        })
  })
  it('Handles invalid/non-existent user (404)', async () => {
    localStorage.setItem('token', 'testToken');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: false,
        status: 404,
        json: async() => ({
            success: false,
            message: 'Conversation request unsuccessful'
        })
    })
    render(<ConversationPage />)
    expect(fetchSpy).toHaveBeenCalledOnce();
    expect(await screen.findByText(/Oops\.\.\. Something went wrong on our end/i)).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  })
  it('Handles 500 server error', async () => {
    localStorage.setItem('token', 'testToken')
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: false,
        status: 500,
        json: async() => ({
            success: false,
            message: 'Server says no'
        })
    })
    render(<ConversationPage />)
    expect(fetchSpy).toHaveBeenCalledOnce();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(await screen.findByText(/Oops... Something went wrong on our end/i))
    expect(screen.queryByText(/No messages in this convo/i)).not.toBeInTheDocument();
  })
  it('Handles network error', async() => {
    localStorage.setItem('token', 'testToken');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));
    render(<ConversationPage />)
    expect(fetchSpy).toHaveBeenCalledOnce();
    expect(await screen.findByText(/Oops... Something went wrong on our end/i)).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(screen.queryByText(/No messages in this convo/i)).not.toBeInTheDocument()
  })
  it('Sends POST /message with recipient ID and content, then updates/displays the sent message', async() => {
    localStorage.setItem('token', 'testToken');
    //TODO: Set up user
    const messageList = [
        {
          content: 'testMessage14',
          createdAt: '2026-12-11T10:49:10.244Z',
          id: '3cb42742-63f5-4cbe-a501-3595e2701d93',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage13',
          createdAt: '2026-12-11T10:49:10.240Z',
          id: 'd766b06c-e924-45b2-9618-c060eac8faac',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage12',
          createdAt: '2026-12-11T10:49:10.236Z',
          id: '8ce3a818-e205-409a-8257-af7584838b4f',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage11',
          createdAt: '2026-12-11T10:49:10.233Z',
          id: '097523d0-3252-4c2f-8b0a-90b1281113d9',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage10',
          createdAt: '2026-12-11T10:49:10.229Z',
          id: 'cd50171b-5541-4538-8754-3d1221248968',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage9',
          createdAt: '2026-12-11T10:49:10.225Z',
          id: '4326c570-86da-4624-b41c-159b919915a3',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage8',
          createdAt: '2026-12-11T10:49:10.222Z',
          id: 'f6aec69f-bd04-41e8-ac3b-71f7f0e3727e',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage7',
          createdAt: '2026-12-11T10:49:10.218Z',
          id: 'ae90fedf-60a5-4b0d-a7f8-7814922b3640',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage6',
          createdAt: '2026-12-11T10:49:10.214Z',
          id: '8bc9a0db-b325-4657-b87c-a80179bba17a',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        },
        {
          content: 'testMessage5',
          createdAt: '2026-12-11T10:49:10.207Z',
          id: 'bcab2f90-7799-4e4c-872b-0f00284f38b4',
          senderId: '2cdce0c5-0a1f-4bb6-b545-ec451abef758'
        }
      ]
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async() => ({
            success: true,
            message: 'Conversation request successful',
            data: {
      user: {
        first_name: 'First',
        last_name: 'Last',
        username: 'myMessagesTest123!',
        email: 'realemail@test.com'
      },
      messages: messageList,
            }
        })
    })
    render(<ConversationPage />)
    expect(await screen.findByLabelText(/New Message:/i)).toBeInTheDocument()
    //TODO: User type message and click send
    //TODO: Submit function sends POST with recipient ID and content 
    //TODO: Display updates with new message - I want this to make a fresh call for the message list

  })
//   it('Handles invalid recipient / validation error (400), unauthenticated (401), missing user (404), or server/network errors cleanly when sending')
})