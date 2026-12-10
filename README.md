# DeliveryInstaKartMobile

Delivery-agent mobile app for the InstantShopping backend (Express + Prisma + PostgreSQL + Socket.io).

Expo SDK 52 · Expo Router 4 · Zustand · Axios · Socket.io · react-native-maps

## Scripts

```bash
npm run start      # expo start
npm run lint       # expo lint (ESLint, 0 warnings policy)
npm run typecheck  # tsc --noEmit (strict)
npm run android    # expo start --android
npm run ios        # expo start --ios
```

## Backend configuration

API and socket URLs resolve in this order:

1. `EXPO_PUBLIC_API_BASE_URL` / `EXPO_PUBLIC_SOCKET_URL` env vars (baked into the JS bundle at build time)
2. `app.json` → `extra.apiBaseUrl` / `extra.socketUrl`
3. `http://localhost:4000/api/v1` / `http://localhost:4000` (development only)

For a production build, set the env vars before bundling (e.g. in EAS build secrets) or update the `extra` block in `app.json`.

## Checks before release

- `npm run typecheck` and `npm run lint` must pass
- `npx expo export --platform android` must bundle without errors
- Set real backend URLs (see above)
- Remaining dependency advisories are inside the Expo SDK 52 toolchain (tar, glob, postcss, @xmldom/xmldom); they require upgrading to a newer Expo SDK

## Known product gaps (vs requirements.md)

- Push notifications for assignments work only while the app/socket is alive (no FCM/APNs integration yet — Phase 2)
- Proof-of-delivery photo upload (requirements §5.6) is not implemented in the UI
- Background location posts via REST instead of Socket.io `delivery:location-update` (deliberate: sockets are unreliable in background tasks)
- Accept → PICKED_UP in the delivery queue mirrors the only available status endpoint; if the backend adds a dedicated accept endpoint, revisit
