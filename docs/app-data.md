# Changing a fact in the mobile app

The app gets its facts from this repo. Edit a file on `main`, and the app follows
by itself. There is no app update and no deploy.

## Change a fare or a hotline

1. Open the file on github.com:

   | What                                      | File                                                                                |
   | ----------------------------------------- | ----------------------------------------------------------------------------------- |
   | Ferry fares and port numbers              | [`src/data/ferry.ts`](../src/data/ferry.ts)                                         |
   | Hotlines and hospitals                    | [`src/data/hotlines.ts`](../src/data/hotlines.ts)                                   |
   | Town hall, police, fire, rescue of a town | [`src/data/municipalityGuides.ts`](../src/data/municipalityGuides.ts)               |
   | Guides                                    | `content/services/<category>/<guide>.md`, listed in the `index.yaml` of that folder |

2. Press the pencil, change only the value between the quotes or after
   `amount:`, and press **Commit changes** to `main`. When the fares change, also
   set `ferryFaresFrom`, the day they start.
3. Call a phone number before you publish it. A wrong emergency number can hurt
   someone.

## Add a place to the map

1. Open [`src/data/morePlaces.json`](../src/data/morePlaces.json) and press the pencil.
2. Copy this to the top, just below the first `[`, and change the values:

   ```json
     {
       "kind": "visit",
       "name": "Name of the place",
       "pin": "13.44781, 121.84012",
       "source": "https://page-that-tells-about-it"
     },
   ```

3. Press **Commit changes** to `main`. The pin shows on the map in about 15 minutes, and
   the bell in the app says that the map changed.

- **`pin`**: on Google Maps, hold the place on a phone or right-click it on a computer,
  and copy the two numbers. The app finds the town and barangay from it.
- **`kind`**: `visit`, `stay`, `food`, `shop`, `office`, `hall`, `police`, `fire`,
  `hospital`, `health`, `school`, `church`, `money`, `fuel`, `terminal`, `port` or
  `transport`. Never a new word: older apps would refuse the whole file.
- **`"approximate": true`**: add it when you are not sure of the exact spot. The app says so.
- **`source`**: the page of the place or its office. Do not copy lists from Google Maps
  itself: take the page of the place, or a local directory that tells about it.
- Never add a private home, also when it is mapped as a guest house.
- For an island or a spot far from land, also add `"town": "mogpog"`.

A wrong kind, a pin outside Marinduque or the same place twice stops the workflow, and
its issue says which place to correct. People without access can ask for a place with the
[form](https://github.com/b0urbonn/bettermarinduque/issues/new?template=new-place.yml).

## What happens next

1. The workflow [Publish App Data](https://github.com/b0urbonn/bettermarinduque/actions/workflows/publish-app-data.yml)
   starts. Open its run to see each old and new value.
2. If something looks wrong (no 911, a number with a letter in it, many guides
   gone), it publishes nothing and opens an issue that says why. The app keeps
   the facts it has.
3. If all is well, the new files go to the branch `app-data`, and
   `bettermarinduque.vercel.app/app/v1/` shows them.

It takes about 15 minutes until the files are live: a few for the workflow and up
to 10 for caches. Each phone gets them the next time the app checks with internet.

The **website's own pages** do not change this way. They need a deploy.

The DPWH and PhilGEPS project lists are renewed every morning without you.

## Undo

Undo the change on `main`: open the commit, press **Revert** if GitHub offers it,
or edit the old value back in. The workflow runs again and the app follows.

Do not go back in the branch `app-data` itself. Phones ignore files with an
older date, so they would keep the wrong fact.

## You removed many guides on purpose

More than 20% fewer guides, places or hotlines stops the workflow. If you meant
it, open [Publish App Data](https://github.com/b0urbonn/bettermarinduque/actions/workflows/publish-app-data.yml),
press **Run workflow**, tick the box about removing, and run it.

Phones then keep their old guides or places until the next version of the app. They
still get every corrected number and fare.

## When someone reports a mistake

"Report wrong information" in the app opens a form on GitHub. Each report becomes an
issue with the label `wrong-info`.

1. Check it at the office's own page, or call. Never change a number from a report alone.
2. Change the file as above, and write the source in `docs/marinduque-facts.md`.
3. Thank the person in the issue, say what you changed, and close it.

## When a source changes

The Data Watchdog looks every day at the ferry company's fares. When one changes,
it opens the issue "Check these facts" with the old and the new value. It never
edits a fact: check it, then change the file as above.

The websites of the province, DILG MIMAROPA and Torrijos refuse automated reading,
so nothing watches their phone numbers. Open them in a browser now and then:

- https://marinduque.gov.ph/emergency-contacts/
- https://mimaropa.dilg.gov.ph/contact-us/field-office/
- https://hamossatorrijos.gov.ph/contact-us/
