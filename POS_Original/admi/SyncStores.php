<?php
 
namespace Admi;

/**
 * SyncStores
 *
 * @Table(name="sync_stores")
 * @Entity
 */
class SyncStores
{
    public function getASClassName()
    {
        return 'Admi.SyncStores';
    }

    /**
     * @var bigint $id
     *
     * @Column(name="id", type="bigint", nullable=false)
     * @Id
     */
    public $id;

    /**
     * @var string $cveVnd
     *
     * @Column(name="cve_vnd", type="string", length=4, nullable=true)
     */
    public $cveVnd;
    
    /**
     * @var string $cveCte
     *
     * @Column(name="cve_cte", type="string", length=50, nullable=true)
     */
    public $cveCte;

    /**
     * @var string $cteEfectivo
     *
     * @Column(name="cte_efectivo", type="string", length=6, nullable=true)
     */
    public $cteEfectivo;
    
    /**
     * @var string $cteGenSoc
     *
     * @Column(name="cte_gen_soc", type="string", length=6, nullable=true)
     */
    public $cteGenSoc;
    
    /**
     * @var string $nomCon
     *
     * @Column(name="nom_con", type="string", length=50, nullable=true)
     */
    public $nomCon;

    /**
     * @var string $nomHost
     *
     * @Column(name="nom_host", type="string", length=15, nullable=true)
     */
    public $nomHost;

    /**
     * @var datetime $fSyncb
     *
     * @Column(name="f_syncb", type="datetime", nullable=true)
     */
    public $fSyncb;

    /**
     * @var datetime $fSynce
     *
     * @Column(name="f_synce", type="datetime", nullable=true)
     */
    public $fSynce;

    /**
     * @var string $tipStr
     *
     * @Column(name="tip_str", type="string", length=1, nullable=true)
     */
    public $tipStr;

    /**
     * @var integer $numPrec
     *
     * @Column(name="num_prec", type="integer", nullable=true)
     */
    public $numPrec;

    /**
     * @var string $cveAlm
     *
     * @Column(name="cve_alm", type="string", length=3, nullable=true)
     */
    public $cveAlm;
    
    /**
     * @var string $tipPres
     *
     * @Column(name="tip_pres", type="string", length=20, nullable=true)
     */
    public $tipPres;
         
    /**
     * @var string $dbMatriz
     *
     * @Column(name="db_matriz", type="string", length=50, nullable=true)
     */
    public $dbMatriz;
    
    /**
     * @var string $ipMatriz
     *
     * @Column(name="ip_matriz", type="string", length=50, nullable=true)
     */
    public $ipMatriz;

    /**
     * @var text $conditions
     *
     * @Column(name="conditions", type="text", nullable=true)
     */
    public $conditions;
    
    /**
     * @var string $coment
     *
     * @Column(name="coment", type="string", nullable=true)
     */
    public $coment;
    
    /**
     * Set id
     *
     * @param bigint $id
     */
    public function setId($id)
    {
        $this->id = $id;
    }

    /**
     * Get id
     *
     * @return bigint $id
     */
    public function getId()
    {
        return $this->id;
    }

    /**
     * Set cveVnd
     *
     * @param string $cveVnd
     */
    public function setCveVnd($cveVnd)
    {
    	$this->cveVnd = $cveVnd;
    }
    
    /**
     * Get cveVnd
     *
     * @return string $cveVnd
     */
    public function getCveVnd()
    {
    	return $this->cveVnd;
    } 
    
    /**
     * Set cveCte
     *
     * @param string $cveCte
     */
    public function setCveCte($cveCte)
    {
        $this->cveCte = $cveCte;
    }

    /**
     * Get cveCte
     *
     * @return string $cveCte
     */
    public function getCveCte()
    {
        return $this->cveCte;
    }

    /**
     * Set cteEfectivo
     *
     * @param string $cteEfectivo
     */
    public function setCteEfectivo($cteEfectivo)
    {
    	$this->cteEfectivo = $cteEfectivo;
    }
    
    /**
     * Get cteEfectivo
     *
     * @return string $cteEfectivo
     */
    public function getCteEfectivo()
    {
    	return $this->cteEfectivo;
    }
    
    /**
     * Set cteGenSoc
     *
     * @param string $cteGenSoc
     */
    public function setCteGenSoc($cteGenSoc)
    {
    	$this->cteGenSoc = $cteGenSoc;
    }
    
    /**
     * Get cteGenSoc
     *
     * @return string $cteGenSoc
     */
    public function getCteGenSoc()
    {
    	return $this->cteGenSoc;
    }
    
    /**
     * Set nomCon
     *
     * @param string $nomCon
     */
    public function setNomCon($nomCon)
    {
        $this->nomCon = $nomCon;
    }

    /**
     * Get nomCon
     *
     * @return string $nomCon
     */
    public function getNomCon()
    {
        return $this->nomCon;
    }

    /**
     * Set nomHost
     *
     * @param string $nomHost
     */
    public function setNomHost($nomHost)
    {
        $this->nomHost = $nomHost;
    }

    /**
     * Get nomHost
     *
     * @return string $nomHost
     */
    public function getNomHost()
    {
        return $this->nomHost;
    }

    /**
     * Set fSyncb
     *
     * @param datetime $fSyncb
     */
    public function setFSyncb($fSyncb)
    {
        $this->fSyncb = $fSyncb;
    }

    /**
     * Get fSyncb
     *
     * @return datetime $fSyncb
     */
    public function getFSyncb()
    {
        return $this->fSyncb;
    }

    /**
     * Set fSynce
     *
     * @param datetime $fSynce
     */
    public function setFSynce($fSynce)
    {
        $this->fSynce = $fSynce;
    }

    /**
     * Get fSynce
     *
     * @return datetime $fSynce
     */
    public function getFSynce()
    {
        return $this->fSynce;
    }

    /**
     * Set tipStr
     *
     * @param string $tipStr
     */
    public function setTipStr($tipStr)
    {
        $this->tipStr = $tipStr;
    }

    /**
     * Get tipStr
     *
     * @return string $tipStr
     */
    public function getTipStr()
    {
        return $this->tipStr;
    }

    /**
     * Set numPrec
     *
     * @param integer $numPrec
     */
    public function setNumPrec($numPrec)
    {
        $this->numPrec = $numPrec;
    }

    /**
     * Get numPrec
     *
     * @return integer $numPrec
     */
    public function getNumPrec()
    {
        return $this->numPrec;
    }
    
    /**
     * Set cveAlm
     *
     * @param string $cveAlm
     */
    public function setCveAlm($cveAlm)
    {
    	$this->cveAlm = $cveAlm;
    }
    
    /**
     * Get cveAlm
     *
     * @return string $cveAlm
     */
    public function getCveAlm()
    {
    	return $this->cveAlm;
    }
    
    /**
     * Set tipPres
     *
     * @param string $tipPres
     */
    public function setTipPres($tipPres)
    {
    	$this->tipPres = $tipPres;
    }
    
    /**
     * Get tipPres
     *
     * @return string $tipPres
     */
    public function getTipPres()
    {
    	return $this->tipPres;
    }
    
    /**
     * Set dbMatriz
     *
     * @param string $dbMatriz
     */
    public function setDbMatriz($dbMatriz)
    {
    	$this->dbMatriz = $dbMatriz;
    }
    
    /**
     * Get dbMatriz
     *
     * @return string $dbMatriz
     */
    public function getDbMatriz()
    {
    	return $this->dbMatriz;
    }
    
    /**
     * Set ipMatriz
     *
     * @param string $ipMatriz
     */
    public function setIpMatriz($ipMatriz)
    {
    	$this->ipMatriz = $ipMatriz;
    }
    
    /**
     * Get ipMatriz
     *
     * @return string $ipMatriz
     */
    public function getIpMatriz()
    {
    	return $this->ipMatriz;
    }
    
    /**
     * Set conditions
     *
     * @param text $conditions
     */
    public function setConditions($conditions)
    {
    	$this->conditions = $conditions;
    }
    
    /**
     * Get conditions
     *
     * @return text $conditions
     */
    public function getConditions()
    {
    	return $this->conditions;
    }
    
    /**
     * Set coment
     *
     * @param text $coment
     */
    public function setComent($coment)
    {
    	$this->coment = $coment;
    }
    
    /**
     * Get coment
     *
     * @return text $coment
     */
    public function getComent()
    {
    	return $this->coment;
    }
    
}