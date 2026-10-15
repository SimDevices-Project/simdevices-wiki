;(function () {
  function languageNavigation(hook) {
    var observedNav
    var observer
    function updateLanguageLinks() {
      var hash = window.location.hash.slice(1) || '/'
      var path = hash.split('?')[0]
      var english = /^\/en-us(?:\/|$)/.test(path)
      var sourcePath = path.replace(/^\/en-us(?=\/|$)/, '') || '/'
      var query = new URLSearchParams(hash.split('?')[1] || '')
      // Heading IDs differ between translations. Switch to the same page's top.
      query.delete('id')
      var suffix = query.toString() ? '?' + query.toString() : ''
      document.documentElement.lang = english ? 'en-US' : 'zh-CN'
      document.querySelectorAll('.app-nav a').forEach(function (link) {
        var label = link.textContent.trim()
        if (label !== 'English' && label !== '简体中文') return
        var targetEnglish = label === 'English'
        link.setAttribute('href', '#' + (targetEnglish ? '/en-us' : '') + sourcePath + suffix)
        link.setAttribute('hreflang', targetEnglish ? 'en-US' : 'zh-CN')
        if (targetEnglish === english) link.setAttribute('aria-current', 'true')
        else link.removeAttribute('aria-current')
      })
    }
    function updateAndObserve() {
      updateLanguageLinks()
      var nav = document.querySelector('.app-nav')
      if (!nav || nav === observedNav) return
      if (observer) observer.disconnect()
      observedNav = nav
      // Docsify can replace navbar contents after the page's doneEach hook.
      observer = new MutationObserver(updateLanguageLinks)
      observer.observe(nav, { childList: true, subtree: true })
    }
    hook.doneEach(updateAndObserve)
    hook.ready(updateAndObserve)
  }
  window.$docsify = window.$docsify || {}
  window.$docsify.plugins = [].concat(window.$docsify.plugins || [], languageNavigation)
})()
