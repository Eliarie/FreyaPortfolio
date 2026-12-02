<script lang="ts">
  import { Router, Route } from 'svelte-routing';
  import SiteHeader from './lib/components/SiteHeader.svelte';
  import Home from './routes/Home.svelte';
  import Work from './routes/Work.svelte';
  import Writing from './routes/Writing.svelte';
  import About from './routes/About.svelte';
  import Contact from './routes/Contact.svelte';
  import Competencies from './routes/PreEduCoreCompetition.svelte';
  import Competency from './routes/Competency.svelte';
  import NotFound from './routes/NotFound.svelte';
  import Redirect from './lib/components/Redirect.svelte';

  export let url = '';
</script>

<Router {url}>
  <SiteHeader />
  <main>
    <Route path="/" component={Home} />
    <Route path="/work" component={Work} />
    <Route path="/portfolio_sum"><Redirect to="/work" /></Route>
    <Route path="/writing" component={Writing} />
    <Route path="/insight"><Redirect to="/writing" /></Route>
    <Route path="/about" component={About} />
    <Route path="/contact" component={Contact} />
    <Route path="/contect"><Redirect to="/contact" /></Route>
    <Route path="/PreEduCoreCompetition" component={Competencies} />
    <Route path="/practice/professionalVitality"><Redirect to="/practice/educationalInfluence" /></Route>
    <Route path="/practice/:slug" let:params>
      <Competency slug={params.slug} />
    </Route>
    <Route component={NotFound} />
  </main>
</Router>
