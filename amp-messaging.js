window.AMPChat = {
  mount(client, user, row, host) {
    if (!host || !user) return;
    const id = row.id;
    host.innerHTML = `<section class="amp-chat"><div class="amp-chat-title">Conversation · Live updates</div><div class="amp-chat-log" role="log" aria-live="polite"></div><form><textarea required maxlength="4000" rows="2" placeholder="Type a message…" aria-label="Message"></textarea><button type="submit">Send</button></form><small role="status"></small></section>`;
    const log = host.querySelector(".amp-chat-log"),
      form = host.querySelector("form"),
      input = form.querySelector("textarea"),
      button = form.querySelector("button"),
      status = host.querySelector("small");
    let busy = false,
      closed = false,
      loading = false,
      previous = "";
    async function refresh() {
      if (closed || loading) return;
      loading = true;
      try {
        const { data, error } = await client
          .from("inquiry_messages")
          .select("id,sender_id,body,created_at")
          .eq("inquiry_id", id)
          .order("created_at", { ascending: true })
          .order("id", { ascending: true });
        if (error) throw error;
        if (closed) return;
        const rows = [
          {
            sender_id: row.customer_id,
            body: row.message,
            created_at: row.created_at,
          },
          ...(data || []),
        ];
        const signature = JSON.stringify(rows);
        if (signature === previous) return;
        previous = signature;
        log.replaceChildren();
        for (const m of rows) {
          const bubble = document.createElement("div");
          bubble.className =
            "amp-bubble" + (m.sender_id === user.id ? " mine" : "");
          const body = document.createElement("div");
          body.textContent = m.body || "";
          const time = document.createElement("small");
          time.textContent =
            (m.sender_id === user.id ? "You" : "Other participant") +
            " · " +
            new Date(m.created_at).toLocaleString();
          bubble.append(body, time);
          log.append(bubble);
        }
        log.scrollTop = log.scrollHeight;
      } catch (e) {
        status.textContent = "Unable to load messages: " + (e.message || e);
      } finally {
        loading = false;
      }
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = input.value.trim();
      if (!body || busy) return;
      busy = true;
      button.disabled = true;
      status.textContent = "Sending…";
      try {
        const { error } = await client
          .from("inquiry_messages")
          .insert({ inquiry_id: id, sender_id: user.id, body });
        if (error) throw error;
        input.value = "";
        status.textContent = "Sent";
        await refresh();
      } catch (e) {
        status.textContent = "Not sent: " + (e.message || e);
      } finally {
        busy = false;
        button.disabled = false;
      }
    });
    if (!row.customer_id) {
      form.hidden = true;
      status.textContent =
        "Legacy guest enquiry: no registered visitor is linked.";
    }
    const channel = client
      .channel("amp-chat-" + id + "-" + Math.random().toString(36).slice(2))
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "inquiry_messages",
          filter: "inquiry_id=eq." + id,
        },
        refresh,
      )
      .subscribe();
    const timer = setInterval(() => {
      if (
        !host.isConnected ||
        host.closest("dialog:not([open])") ||
        host.closest(".hidden")
      ) {
        closed = true;
        clearInterval(timer);
        client.removeChannel(channel);
      } else refresh();
    }, 3000);
    refresh();
  },
};
