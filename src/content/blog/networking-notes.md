---
title: 'Some notes on networking basics'
description: "Archive of one of my fairly short self-study session notes about networking basics."
date: 2026-12-20
tags: ['networking', 'osi-model', 'fundamentals']
authors: ['rin']
---

## Background

So apparently I was recommended a video about the core stuff related to networking. The common expression would be *from cables to the cloud*.

This is a cleaned up version of my teach-myself-the-concept note, that one was very messy and all, but it covers the idea. I comment on what the video mentions, add some notes or remarks, and re-explain concepts without much external material help. For this cleanup I did check some materials, however most of which is still my own understanding.

The source video is https://www.youtube.com/watch?v=ejzVUectnc4, though it is only occasionally useful if you've already grasped the *flow* introduced. The video doesn't go into what the acronyms used mean (which, frankly, is *not necessary* at this stage yet), a few of which are skimmed to just the very basics.

The target here is actually not to know everything the video's talking about but just around 70~80% of *the structure*. Then, when we get to expand on concepts, we have an idea of where on that structure are we in and add on top of it. That'd be much more efficient when we branch out.

## Prologue

So before we get into what the video's talking about, I went out of my way to ask some seniors about some stuff. The video is actually describing the flow in the *reverse order* compared to normal theory CS courses. If you're in *Network Engineering* or *IT*, however; you will go in this order.

Networking is organized into layers so each layer solves one job, then it hands that off to the next. The four layers described in the video are actually **Layers 1-4 of the 7-layer OSI model**. The top 3 layers are irrelevant to this note.

The table below describes what the video will talk about.

| **OSI Layer** | Job                                                | Addressing  |
| ------------- | -------------------------------------------------- | ----------- |
| Transport     | Deliver data to the right *application*            | Ports       |
| Network       | Route data between *different networks*            | IP address  |
| Data Link     | Move data within a *local network*                 | MAC address |
| Physical      | Turn bits into electrical, light, or radio signals | -           |

Even though this video goes from the bottom up, a sending computer actually wraps data from the *top down* (hence, the CS courses). This is called ***encapsulation***. The receiver will then unwrap this from the *bottom up*, and is called ***decapsulation***.

```mermaid
flowchart TD
    App["Application Data"] --> L4["Transport: Add Ports -> Segment"]
    L4 --> L3["Network: Add IP Addresses -> Packet"]
    L3 --> L2["Data Link: Add MAC Addresses -> Frame"]
    L2 --> L1["Physical: Encode to Signals -> Raw Bits on Medium"]
```

---

## Physical

A **bit** is a single `0` or `1`, a **byte** is usually 8 bits, you know this one.

Layer 1 just encodes raw bits into signals (voltages, light pulses, radio waves, whatever), and then these bits are recovered at the other end. In a typical CS course, this layer is probably skimmed through 20 minutes in. Getting into the details of this is *Electrical Engineering*'s job.

I'll just leave a very short table with remarks. This won't be brought up.

| Medium          | Signal Type                | Range                           | Characteristics                                                         |
| --------------- | -------------------------- | ------------------------------- | ----------------------------------------------------------------------- |
| Copper Ethernet | Electrical voltage pulses  | 100m max channel                | Cheap, easy to terminate, susceptible to attenuation and EMI.           |
| Fiber Optics    | Pulses of light            | MMF or SMF, basically very long | Very low signal loss. The backbone of data centers and undersea cables. |
| Wi-Fi           | RF (radio frequency) waves | Tens of meters indoors          | Wireless convenience, but prone to interference and attenuation.        |

Some remarks:

- A standard twisted-pair copper run is capped at 100m, actually under standards (IEEE 802.3 and ANSI/TIA-568.) Past that distance, some issues then arise, main cause would be attenuation due to resistance and capacitance.
- Optical fiber has a pure glass core wrapped in some stuff with low refractive index. Light stays trapped inside by Snell's law.
- A modern Wi-Fi device uses a *transceiver* with a TX (transmit) and RX (receive) path. The *Wi-Fi Alliance* (no, not joking) gave friendlier names to the IEEE 802.11 standards, so Wi-Fi 6, Wi-Fi 7, etc.

---

## Local Networks

This layer gets data from one device to another ***within the same local network.*** This is an important distinction to remember.

### MAC addresses and the frame

MAC stands for *Media Access Control*. This value is a **48-bit** hardware identifier, written as 12 hexadecimal digits. For example, `00:1A:2B:3C:4D:5E`. This value is unique to *every singular device*, even devices of the same model.

This layer wraps the Layer 3's packet (we'll get to this later) inside something called a ***frame***. This frame contains a ***source MAC*** and a ***destination MAC***. There's also a frame check sequence, and it's to detect corrupted bits.

### Traffic

Now that we've established that, the way we transport *traffic* then follows.

| Type      | Scope     | Scope                  |
| --------- | --------- | ---------------------- |
| Unicast   | 1-to-1    | Target's exact MAC     |
| Broadcast | 1-to-all  | `FF:FF:FF:FF:FF:FF`    |
| Multicast | 1-to-many | *Reserved group MAC*\* |

> [!note]
> \* There's a special remark for multicast that the video didn't mention, though was implicitly shown.

The destination MAC field only homes one value, so 1-to-many works like this: there's a *group MAC address*, and *interested devices* will *subscribe* to this group address. It's exactly like a group chat. As to how that works, it's beyond the scope of this note, but the *switch* (we'll get to this next) uses *snooping* to forward a frame to only the subscribed ports.

### Switch

Let's say we want 50 computers to communicate. We could just wire everybody up, but that doesn't scale well, and is very impractical.

A ***switch*** connects devices in the same *local network* and forwards frames using a ***MAC address table***. Exactly as the name says, it maps `MAC address` to the corresponding `physical port` on the switch.

The video already has the scenario written up, so I'll just put recaps here. When a frame arrives at a switch,
1. It records `Source MAC -> Incoming Port`
2. If the transport is
	- a ***known unicast***: It just forwards out to that matching port.
	- an ***unknown unicast***, or a ***broadcast***: It *floods* the frame out to every port *except the port that the frame came out of*. When the destination later replies, the switch would learn its MAC from the *source MAC field* in the frame.

### Scaling this layer

What if we want to *scale* this local network? Everybody could be on a flat switch, but then a lot of issues come up. Let's go through each mechanism with the corresponding underlying issue.

#### 1. VLAN

Let's say we have 50 machines for the Finance team, and 50 for the IT team. All 100 machines are on a flat switch.

Finance sends one unknown unicast, or just a normal broadcast. That would then reach IT too, and obviously, you don't want all of IT to sniff on it. It is also a waste of bandwidth, in that we are sending data to the department that doesn't need it.

A ***VLAN*** splits a physical switch into many isolated switches. I unintuitively tell myself the V in VLAN stands for Virtual, because the physical switch is now many virtual switches, and it's actually right. Virtual LAN (IEEE 802.1Q.)

Because a VLAN has the same isolation measures as a normal physical switch, traffic from one VLAN cannot cross to another without a *router* (we'll get to this later), which is exactly what we need.

#### 2. Trunk ports

We add some more machines, for Human Resources this time. 50 more. Your physical switch is now out of ports, and you wire up 2 more just for good measure.

When VLANs span multiple physical switches, normally, running a separate cable per VLAN is impractical. For this, a ***trunk port*** is used. It connects switch-to-switch (or -to-router, we'll get to this, I promise), and it carries multiple VLANs over a single link.

The way it do that is to insert a *tag* that contains a 12-bit *VLAN ID* into each frame. This is called ***VLAN tagging***.

#### 3. STP

You wire switches A->B->C, and then add one more A->C for good measure. It's good as backup resilience, however; it would then introduce a loop, like this:
1. A floods an unknown unicast.
2. B and C receive this unknown unicast.
3. They also flood out unknown unicasts, because switches!

That multiplies infinitely and will kill the switches. This is called a ***broadcast storm***. Switches would be confused seeing the same MAC on different ports, and this is called ***MAC flapping***.

***STP*** (Spanning Tree Protocol) then comes in to solve this part. It
- elects a loop-free logic tree and blocks redundant ports
- automatically monitor the topology and unblock a backup link if one fails

#### 4. LACP

Suppose the 50 users on A need to access multiple things on B. Then, the single uplink cable we've been using becomes a serious bottleneck (you normally don't want one thing to do a lot at the same time), and you think of just adding more cables.

But then STP blocks that as a loop! Do we have something that's like a VLAN but reverse (many-to-one instead of one-to-many)?

***LACP*** (Link Aggregation Control Protocol) bundles many physical cables into a single virtual, logical link. STP would then treat this bundle as a single link, which gives us more bandwidth and backup too, automatically.

After all of that, we can set up ourselves a pretty good setup.

```mermaid
flowchart TD
    subgraph SW_A["Switch A"]
        HR1["HR PC (VLAN 10)"]
        IT1["IT PC (VLAN 20)"]
    end

    subgraph SW_B["Switch B"]
        SRV1["File Server (VLAN 10)"]
        SRV2["Admin Server (VLAN 20)"]
    end

    subgraph SW_C["Switch C (Backup Path)"]
        HR2["HR Printer (VLAN 10)"]
    end

    SW_A <==>|"LACP Trunk (Active)"| SW_B
    SW_A <-->|"Trunk (Active)"| SW_C
    SW_B -.-x|"Trunk (Blocked by STP until failover)"| SW_C
```

---

## The network

All this time we've been talking about MAC addresses.

MAC addresses only work locally. Because MAC addresses are **flat**, which means they have no geographic or network hierarchy, switches can't flood unknown unicasts across billions of devices worldwide. Layer 3 would solve this issue.

### IP

An ***IP address*** is a hierarchical address that changes depending on the network you join. At your home it's this one, at the cafe it's that one, at your lover's it's a different one.

The most well-known type of IP is IPv4. They are 32-bit addresses, with the format `xxx.xxx.xxx.xxx`, each octet `0-255`. For example, `192.168.1.10`.

Then comes the ***subnet mask***. It splits a typical IP address into 2 parts into a *network portion* and a *host portion*. The video compares this to a *street name* and a *house number*.
- The ***network portion*** identifies the *network* the device belongs to.
- The ***host portion*** identifies the *specific device* inside that network.

How would they be useful? A computer can compare your network portion with the destination's, and it would figure out if the target is *local* or *remote*. If it's local, Layer 2 would solve it, and if it's remote, it would then send to the *default gateway* (we'll get to this in a bit.)

### ARP

We've established the switch reads MAC addresses and has its own table for that. Great. Now, what if your computer only knows the *local* destination's *IP*?

***ARP*** (*Address Resolution Protocol*, it helps to know this one) is then used.

```mermaid
sequenceDiagram
    participant A as Host A (192.168.1.10)
    participant SW as Switch
    participant B as Host B (192.168.1.20)

    A->>SW: ARP Request - Who has 192.168.1.20? Tell 192.168.1.10
    SW->>B: Floods to all local ports
    B-->>SW: ARP Reply - 192.168.1.20 is at BB:BB:BB:BB:BB:BB
    SW-->>A: Forwards reply
    Note over A: Saves 192.168.1.20 -> BB:BB:BB:BB:BB:BB in ARP cache
```

The ARP request is a *broadcast* and the ARP reply is a *unicast*.

### Router

Now what if it's a *remote* destination?

For this, another major device is used, a ***router***. The key distinction to make:
- ***Switches*** connect devices *within* a single, local network.
- ***Routers*** connect *different* networks. They would handle:
	- Completely separate physical/remote networks
	- Different VLANs on the same switch (this is called *Inter-VLAN*)

When a destination IP is outside of your *local subnet*, your device sends the frame to its ***default gateway***. This is usually your local router's MAC address. The final destination's IP is wrapped inside something called the ***packet***.

You could imagine something like this:

```mermaid
flowchart TD
    subgraph LAN["Local Switch (Inter-VLAN)"]
        V10["VLAN 10: 10.0.10.0/24"]
        V20["VLAN 20: 10.0.20.0/24"]
    end

    R1["Router (Default Gateway)"]
    INET["Internet / Remote Networks"]

    V10 <-->|"Trunk"| R1
    V20 <-->|"Trunk"| R1
    R1 <-->|"Public Interface"| INET
```

Just as switches have their own MAC address tables, routers also maintain a ***routing table***. The routing table has a little more information stored than the MAC table, however. Each entry may specify:
- The ***destination network/prefix***, for example, `10.0.3.0/24`
- The ***next hop*** (which is basically a next router) and/or ***outgoing interface***
- Something called a ***metric and distance***. It's basically cost and trustworthiness for when some paths exist, which we'll discuss now.

### Routing mechanism

Consider 2 routers connecting 3 networks.

```mermaid
flowchart TD
    N1["Network 1 (C1)"] --- RA["Router A"]
    RA --- N2["Network 2 (C2)"]
    N2 --- RB["Router B"]
    RB --- N3["Network 3 (C3)"]
```

A and B only know their own directly connected networks. For C1 to reach C3, A must learn that Network 3 is reachable through the *next hop* B, and vice versa for B->A.

There are 2 ways this could be done:
- Through ***static routing***: An admin manually enters the routes. It is simple, but it is also prone to when links fail.
- Through ***dynamic routing***: The routers automatically exchange their information, and then they calculate paths automatically. They can recalculate them when a link fails.

### Getting on the network

As we've established, an IP address

> …changes depending on the network you join. At your home it's this one, at the cafe it's that one, at your lover's it's a different one.

How does this happen without any sort of intervention at all? Like, you should have to change this whenever you go to another location.

For this, a ***DHCP server*** is configured. This server automatically leases an IP address and some other information to devices that are joining through 4 steps.

I personally think it is more useful to know these 4 steps than the full name. It is the ***DORA handshake***, and it works like this:

```mermaid
sequenceDiagram
    participant C as Client
    participant S as DHCP Server(s)

    C->>S: 1. Discover - Any DHCP servers out there?
    S-->>C: 2. Offer - Here is an available IP
    C->>S: 3. Request - I accept Server X's offer
    Note over S: Non-chosen servers release their offers
    S-->>C: 4. Acknowledge - Lease confirmed
```

The discover request is a *broadcast*. The offer, depending on the configuration, could either be a *unicast* or a *broadcast*, and finally, the request is a *broadcast* (noteworthy, because this allows the *other* servers to release their offer.)

Now you could get on the internet, go to `google.com`. But wait, that's clearly not an IP address. How does the computer know that's accessible?

A ***DNS*** (Domain Name System, the name just says what it is) acts as the internet's distributed phonebook. It translates human-readable domain names into IP addresses. It has its own table and such, but it is outside of this note's scope. It does help to know, though.

### The IP systems

We've been talking about IPv4, but think about this. They're 32-bit addresses. That makes for $2^{32} \approx 4.29\text{ billion}$ of them. There are *way, way more* devices than that today. How is that possible?

Now, before we get to the thing we're doing today to handle that, IPv6 first. It is destined to be the solution, it is 128-bit hexadecimal, for example `2001:0db8::1`, and that's $2^{128} \approx 3.4 \times 10^{38}$ addresses. However, it is not *backwards-compatible*, and it requires a lot of changes and configurations to be made.

The way they're solving this right now is to use the *Private/Public* model alongside *NAT/PAT*. *Private IP ranges* are reused freely inside homes/offices, and they're not routable on the public internet. *Public IPs* are globally unique and sit on internet-facing router interfaces. As for NAT/PAT:
- ***NAT*** (Network Address Translation): Maps a private IP to a public IP at the router.
- ***PAT*** (Port Address Translation): This one is a little bit more complicated. It extends the NAT by also tracking *unique port numbers* (we'll get to this one), allowing thousands of private devices to share one public IP. This is what they usually run in homes.

I would normally put a flowchart here to recap what we did so far, but I want a homework, so here's a self-study homework for myself.

> [!formal] Self-study homework
> Trace what happens step-by-step from when a laptop opens `google.com` through a router, and draw a complete flowchart.

To do this one, some knowledge from the section below would be useful for some nitty-gritty parts at the end of the flowchart.

---

## Transport

We know IP delivers a packet to the right device. But a device runs a bunch of apps at once, for example, Discord, Spotify, a terminal window with SSH. This layer would deliver this data to the right *application*.

### Port number

A *port* is a 16-bit number `0-65535` that is stamped into this layer's ***header***, which contains the ***source port*** and the ***destination port***. Ports have their own ranges, which the IANA defined like this:
- ***Well-known*** (`0-1023`): Standard system services, for example, `22` SSH, `443` HTTPS
- ***Registered*** (`1024-49151`): Assigned to common applications, for example, `3306` MySQL, `5432` PostgreSQL
- ***Dynamic***, which is the rest, are temporary source ports picked by the client's operating system for outbound connections.

### TCP and UDP

We now have a proper packet. In what ways can we transport it?

| Feature        | TCP                                                   | UDP                                                            |
| -------------- | ----------------------------------------------------- | -------------------------------------------------------------- |
| PDU Name       | Segment                                               | Datagram                                                       |
| Connection     | Handshake                                             | Fire-and-forget                                                |
| Reliability    | 100%, in-order delivery, and retransmits lost packets | Best-effort, no retransmission                                 |
| Speed/Overhead | Higher overhead, slower recovery                      | Minimal overhead, lower latency                                |
| Typical use    | Web browsing\*, file transfers, stuff like that       | Voice/video calls, live streams, online games, stuff like that |

> [!note]
> \* It is worth to know that web browsing nowadays uses the *QUIC* standard, which runs on top of UDP. It has some other things implemented to be reliable and reduce overhead at the same time, but for this note, it's not relevant.

### Basic security preview

This is a topic to explore later, and they are *very important* to look into:
- ***ACLs*** (Access Control Lists): These are stateless *permit/deny* rule lists applied onto router/switch interfaces. They're evaluated *top-down*.
- ***Firewalls/IPS***: Sit at network boundaries. Firewalls could be *stateless* or *stateful*, and the standard nowadays is a *stateful firewall*. Modern *IPS* (Intrusion Prevention System) inspect deeper traffic to block attacks.

These are all super interesting and worth to be checked out at some point.

---

## References

- Original overview video (good for quick rewatches): [give me 22 minutes, you'll never struggle with networking again (YouTube)](https://www.youtube.com/watch?v=ejzVUectnc4)
- **Models**: RFC 1122 (_Requirements for Internet Hosts — Communication Layers_)
- **Layer 1**: IEEE 802.3 (_Ethernet_), ANSI/TIA-568 (_Commercial Building Telecommunications Cabling Standard_), ITU-T G.652 (_Single-Mode Optical Fibre_), IEEE 802.11 (_Wireless LAN / Wi-Fi_)
- **Layer 2**: IEEE 802.1Q (_VLANs & Tagging_), IEEE 802.1D / 802.1w (_STP / RSTP_), IEEE 802.1AX (_Link Aggregation / LACP_), RFC 1112 (_IPv4 Multicast_), RFC 2464 (_IPv6 over Ethernet_)
- **Layer 3**: RFC 826 (_ARP_), RFC 4861 (_IPv6 NDP_), RFC 791 (_IPv4_), RFC 8200 (_IPv6_), RFC 1918 (_Private IPv4 Addresses_), RFC 2131 (_DHCP_), RFC 1034 & RFC 1035 (_DNS_), RFC 3022 (_NAT / NAPT_), RFC 2328 (_OSPF_), RFC 4271 (_BGP-4_)
- **Layer 4 & Security**: RFC 6335 (_IANA Port Numbers_), RFC 9293 (_TCP_), RFC 768 (_UDP_), RFC 9000 (_QUIC_), NIST SP 800-41 Rev. 1 (_Guidelines on Firewalls and Firewall Policy_)