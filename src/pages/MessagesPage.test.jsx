import { describe, vi, beforeEach, it, expect } from "vitest";
import MessagesPage from "./MessagesPage";
import { render, screen, within } from "@testing-library/react";

describe("MessagesPage", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllEnvs();
        localStorage.clear();
    });
    it('Renders list of conversations with latest message preview in order', async () => {
        localStorage.setItem('token', 'definitelyMyToken')
        const conversationList = [
        {
          messageId: '2bb08386-f472-4f86-b604-aac9ae513dbc',
          content: 'singleChatReply1',
          createdAt: '2026-12-10T16:07:50.044Z',
          senderId: 'cfa6c980-c3a7-41c8-ae8c-ff9722659fab',
          recipientId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          otherUserId: 'cfa6c980-c3a7-41c8-ae8c-ff9722659fab'
        },
        {
          messageId: '865712a3-1b95-4af2-8978-9ecfbcc83611',
          content: 'testNewerMessage3',
          createdAt: '2026-12-10T16:07:50.019Z',
          senderId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          recipientId: 'c4e65ceb-8fac-4909-8a0c-6c3c3d3f387d',
          otherUserId: 'c4e65ceb-8fac-4909-8a0c-6c3c3d3f387d'
        },
        {
          messageId: '2b08a185-1ddb-4087-8548-10e5262d75f1',
          content: 'testNewerMessage2',
          createdAt: '2026-12-10T16:07:50.013Z',
          senderId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          recipientId: '7a303a7a-700b-46e3-98e0-12725a807304',
          otherUserId: '7a303a7a-700b-46e3-98e0-12725a807304'
        },
        {
          messageId: '95acd565-ad36-4daf-bf0e-ba2adffea7e5',
          content: 'testNewerMessage1',
          createdAt: '2026-12-10T16:07:50.006Z',
          senderId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          recipientId: 'da763a2a-e3dc-4f4e-a637-e37abe8b72f5',
          otherUserId: 'da763a2a-e3dc-4f4e-a637-e37abe8b72f5'
        },
        {
          messageId: 'cc75a2f8-e17d-43c9-9576-78266f6958b7',
          content: 'testMessage19',
          createdAt: '2026-12-10T16:07:50.002Z',
          senderId: '61ff4d45-0732-460b-a286-68a026f1953b',
          recipientId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          otherUserId: '61ff4d45-0732-460b-a286-68a026f1953b'
        },
        {
          messageId: 'a373bd17-4685-4cf3-af8f-15e886393d17',
          content: 'testMessage18',
          createdAt: '2026-12-10T16:07:49.995Z',
          senderId: 'a999d991-c908-439b-82f6-c170a94fae44',
          recipientId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          otherUserId: 'a999d991-c908-439b-82f6-c170a94fae44'
        },
        {
          messageId: '59343b01-19e1-44e0-aa87-c0f2bf487e51',
          content: 'testMessage17',
          createdAt: '2026-12-10T16:07:49.989Z',
          senderId: '76c477b4-4ee4-41a6-ad3d-83f0736ca865',
          recipientId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          otherUserId: '76c477b4-4ee4-41a6-ad3d-83f0736ca865'
        },
        {
          messageId: 'b5d71c67-394b-4c06-8abe-e454abdc7a8e',
          content: 'testMessage16',
          createdAt: '2026-12-10T16:07:49.982Z',
          senderId: '7179af10-cf37-491c-a6e0-0891048e8645',
          recipientId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          otherUserId: '7179af10-cf37-491c-a6e0-0891048e8645'
        },
        {
          messageId: 'c758e9cb-e275-4b36-af35-b0dac300da2c',
          content: 'testMessage15',
          createdAt: '2026-12-10T16:07:49.976Z',
          senderId: '985e8a39-d24a-4609-b3dd-170d3a57cced',
          recipientId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          otherUserId: '985e8a39-d24a-4609-b3dd-170d3a57cced'
        },
        {
          messageId: '0a9fe3f0-8f77-4917-8ddc-25cfdb6d26c0',
          content: 'testMessage14',
          createdAt: '2026-12-10T16:07:49.970Z',
          senderId: 'b05e8393-d7c7-4553-8863-0edde174e08b',
          recipientId: '52369572-98eb-4de1-bd66-0ccaa71b731d',
          otherUserId: 'b05e8393-d7c7-4553-8863-0edde174e08b'
        }
      ]
        const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({
                success: true,
                message: 'Message request successful',
                data: {
                    conversations: conversationList,
                }
            }),
        })

        render(<MessagesPage />)
        expect(fetchSpy).toHaveBeenCalledOnce()
        expect(await screen.findByRole('list')).toBeInTheDocument();
        const displayList = screen.getAllByRole('listitem');
        expect(displayList).toHaveLength(conversationList.length);
        // Referencing the conversations this way so we know they appear in the order that they are coming from the backend
        conversationList.forEach((convo, index) => {
          const itemCard = within(displayList[index]);
          expect(itemCard.getByText(`User ${convo.otherUserId}`)).toBeInTheDocument()
          expect(itemCard.getByText(convo.content)).toBeInTheDocument()
        })
    })
    it('Renders empty state when user has no messages yet', async () => {
      localStorage.setItem('token', 'testToken');
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({
                success: true,
                message: 'Message request successful',
                data: {
                    conversations: [],
                }
            }),
        })
      render(<MessagesPage />)
      expect(fetchSpy).toHaveBeenCalledOnce();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
      expect(screen.getByText(/You have no messages/i)).toBeInTheDocument()
    })
    it('Handles 500 error gracefully', async () => {
      localStorage.setItem('token', 'testToken');
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
            ok: false,
            status: 500,
            json: async () => ({
                success: false,
                message: 'Server says no'
            }),
        })
      render(<MessagesPage />)
      expect(fetchSpy).toHaveBeenCalledOnce();
      expect(await screen.findByText(/Oops... Something went wrong on our end/i)).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
      expect(screen.queryByText(/You have no messages/i)).not.toBeInTheDocument()
    })
    it('Handles network error', async () => {
      localStorage.setItem('token', 'testToken');
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));
      render(<MessagesPage />)
      expect(fetchSpy).toHaveBeenCalledOnce();
      expect(await screen.findByText(/Oops... Something went wrong on our end/i)).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
      expect(screen.queryByText(/You have no messages/i)).not.toBeInTheDocument()
    })
})