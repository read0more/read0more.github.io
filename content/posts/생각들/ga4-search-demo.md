---
title: "검색창에 친 글자는 GA4에 얼마나 남을까요?"
date: "2026-12-25T00:00:00.000Z"
description: "등록한 키워드와 이메일 주소를 차례로 검색하고 GA4로 가는 값을 개발자 도구에서 비교합니다."
category: "생각들"
tags: ["Next.js"]
draft: true
---

개발 서버를 `NEXT_PUBLIC_GA_ID=G-TEST`로 띄우고 위 검색창에 `Next.js`를 입력해 보세요. 입력을 멈추고 1초가 지난 뒤 개발자 도구 콘솔에서 `dataLayer`를 보면 `search` 이벤트가 하나 있습니다. `search_term`은 `next.js`, `results_count`는 찾은 글 수입니다.

이번에는 `reader@example.com`을 입력해 보세요. 이벤트는 늘지만 `search_term`이 없고 `results_count`만 있습니다. 검색창에 이메일이나 전화번호를 붙여 넣는 경우가 있어서, 미리 등록한 기술 키워드와 똑같은 검색어만 보냅니다.

`GraphQL`은 키워드로 등록했지만 아직 글이 없습니다. 저는 이렇게 `results_count`가 0인 키워드를 모아 다음 글감을 고르려고 합니다. 등록하지 않은 단어는 무엇을 찾았는지 알 수 없고 0건이었다는 기록만 남습니다.

`#Next.js`처럼 태그를 찾을 때는 이벤트가 늘지 않습니다. 태그 검색은 글을 찾지 않아서 결과 수가 늘 0이기 때문입니다.
